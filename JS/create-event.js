import { addEvent } from "./event-data.js";

export function initializeCreateForm(onCreated) {
  const form = document.querySelector("#event-form");
  const message = document.querySelector("#create-message");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const values = new FormData(form);
    const newEvent = addEvent({
      name: values.get("name").trim(),
      date: values.get("date"),
      time: values.get("time"),
      location: values.get("location").trim(),
      fee: values.get("fee").trim(),
      description: values.get("description").trim(),
      image: values.get("image").trim()
    });

    form.reset();
    message.textContent = "Event saved to this browser.";
    onCreated(newEvent);
  });
}
