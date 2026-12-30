export function createEventCard(event, isSaved = false, onSave) {
  const card = document.createElement("article");
  card.className = "event-card";

  const imageBox = document.createElement("div");
  imageBox.className = "event-image";

  if (event.image) {
    const image = document.createElement("img");
    image.src = event.image;
    image.alt = event.name;
    imageBox.appendChild(image);
  } else if (onSave) {
    imageBox.classList.add("event-image-empty");
  }

  if (onSave) {
    const button = document.createElement("button");
    button.className = "save-event";
    button.classList.toggle("saved", isSaved);
    button.type = "button";

    const buttonText = document.createElement("span");
    buttonText.textContent = isSaved ? "Saved" : "Save";

    const buttonLabel = document.createElement("span");
    buttonLabel.className = "visually-hidden";
    buttonLabel.textContent = ` ${event.name}`;

    button.append(buttonText, buttonLabel);
    button.addEventListener("click", () => onSave(event.id));
    imageBox.appendChild(button);
  }

  const content = document.createElement("div");
  content.className = "event-card-content";

  const date = document.createElement("p");
  date.className = "event-meta";
  date.textContent = `${event.date} - ${event.time}`;

  const name = document.createElement("h2");
  name.textContent = event.name;

  const description = document.createElement("p");
  description.className = "event-description";
  description.textContent = event.description;

  const location = document.createElement("p");
  location.className = "event-location";
  location.textContent = `Location: ${event.location}`;

  const fee = document.createElement("p");
  fee.className = "event-fee";
  fee.textContent = `Entrance fee: ${event.fee}`;

  content.append(date, name, description, location, fee);
  card.append(imageBox, content);
  return card;
}
