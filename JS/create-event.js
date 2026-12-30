import { addEvent } from "./event-data.js";

const MAX_IMAGE_BYTES = 2 * 1024 * 1024;
const MAX_IMAGE_WIDTH = 1200;
const IMAGE_QUALITY = 0.82;

function prepareImage(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.addEventListener("error", () => {
      reject(new Error("Could not read that image. Try another file."));
    });

    reader.addEventListener("load", () => {
      const image = new Image();

      image.addEventListener("error", () => {
        reject(new Error("That file is not a valid image. Try another file."));
      });

      image.addEventListener("load", () => {
        try {
          const scale = Math.min(1, MAX_IMAGE_WIDTH / image.naturalWidth);
          const canvas = document.createElement("canvas");
          canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
          canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));

          const context = canvas.getContext("2d");
          context.fillStyle = "#ffffff";
          context.fillRect(0, 0, canvas.width, canvas.height);
          context.drawImage(image, 0, 0, canvas.width, canvas.height);

          resolve(canvas.toDataURL("image/jpeg", IMAGE_QUALITY));
        } catch {
          reject(new Error("Could not read that image. Try another file."));
        }
      });

      image.src = reader.result;
    });

    reader.readAsDataURL(file);
  });
}

function checkImageFile(file) {
  if (!file.type.startsWith("image/")) {
    return "Choose an image file.";
  }

  if (file.size > MAX_IMAGE_BYTES) {
    return "Image is too large. Choose an image under 2 MB.";
  }

  return "";
}

export function initializeCreateForm(onCreated) {
  const form = document.querySelector("#event-form");
  const message = document.querySelector("#create-message");
  const imageInput = document.querySelector("#event-image");
  const imageUrlInput = document.querySelector("#event-image-url");
  const imagePreview = document.querySelector("#event-image-preview");
  const removeImageButton = document.querySelector("#event-image-remove");

  function showMessage(text, isError = false) {
    message.textContent = text;
    message.classList.toggle("error", isError);
  }

  function showImage(src) {
    imagePreview.src = src;
    imagePreview.hidden = false;
    removeImageButton.hidden = false;
  }

  function clearImage() {
    imagePreview.hidden = true;
    imagePreview.removeAttribute("src");
    removeImageButton.hidden = true;
  }

  imageInput.addEventListener("change", async () => {
    clearImage();
    const file = imageInput.files?.[0];

    if (!file) {
      showMessage("");
      return;
    }

    const problem = checkImageFile(file);
    if (problem) {
      imageInput.value = "";
      showMessage(problem, true);
      return;
    }

    try {
      showImage(await prepareImage(file));
      showMessage("");
    } catch (error) {
      imageInput.value = "";
      showMessage(error.message, true);
    }
  });

  imageUrlInput.addEventListener("input", () => {
    if (imageInput.files?.length) {
      return;
    }

    const url = imageUrlInput.value.trim();
    if (url) {
      showImage(url);
    } else {
      clearImage();
    }
    showMessage("");
  });

  removeImageButton.addEventListener("click", () => {
    imageInput.value = "";
    imageUrlInput.value = "";
    clearImage();
    showMessage("");
    imageInput.focus();
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    let image = "";
    const file = imageInput.files?.[0];

    if (file) {
      const problem = checkImageFile(file);
      if (problem) {
        showMessage(problem, true);
        return;
      }

      try {
        image = await prepareImage(file);
      } catch (error) {
        showMessage(error.message, true);
        return;
      }
    } else {
      image = imageUrlInput.value.trim();
    }

    const values = new FormData(form);
    let newEvent;

    try {
      newEvent = addEvent({
        name: values.get("name").trim(),
        date: values.get("date"),
        time: values.get("time"),
        location: values.get("location").trim(),
        fee: values.get("fee").trim(),
        description: values.get("description").trim(),
        image
      });
    } catch (error) {
      const isFull = error?.name === "QuotaExceededError" ||
        error?.name === "NS_ERROR_DOM_QUOTA_REACHED";
      showMessage(
        isFull
          ? "This browser's storage is full. Remove an image or publish without one."
          : "Could not save the event in this browser.",
        true
      );
      return;
    }

    form.reset();
    clearImage();
    showMessage("Event saved to this browser.");
    onCreated(newEvent);
  });
}
