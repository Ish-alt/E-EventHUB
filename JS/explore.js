import { getEvents } from "./event-data.js";
import { createEventCard } from "./event-card.js";

const eventList = document.querySelector(".event-list");
const searchForm = document.querySelector(".search-link");
const searchInput = document.querySelector("#event-search");
const emptyMessage = document.querySelector("#empty-message");

searchInput.value = new URLSearchParams(location.search).get("q") || "";

function renderEvents() {
  const searchText = searchInput.value.trim().toLowerCase();
  const matchingEvents = getEvents().filter((event) =>
    Object.values(event).join(" ").toLowerCase().includes(searchText)
  );

  eventList.replaceChildren(...matchingEvents.map((event) => createEventCard(event)));
  emptyMessage.hidden = matchingEvents.length > 0;
}

searchInput.addEventListener("input", renderEvents);
searchForm.addEventListener("submit", (event) => event.preventDefault());
renderEvents();
