import { isAuthenticated, signOut } from "./auth-state.js";
import { getEvents } from "./event-data.js";
import { getSavedEventIds, toggleSavedEvent } from "./save-event.js";
import { createEventCard } from "./event-card.js";
import { initializeCreateForm } from "./create-event.js";

if (!isAuthenticated()) {
  location.replace("Login.html");
} else {
  const eventList = document.querySelector(".event-list");
  const searchForm = document.querySelector(".event-search");
  const searchInput = document.querySelector("#event-search");
  const emptyMessage = document.querySelector("#empty-message");
  const eventResults = document.querySelector("#event-results");
  const createPanel = document.querySelector("#create-panel");
  const resultsTitle = document.querySelector("#results-title");
  const resultsCopy = document.querySelector("#results-copy");
  const savedButton = document.querySelector("#show-saved");
  const createButton = document.querySelector("#show-create");
  let currentView = "all";

  function renderEvents() {
    const searchText = searchInput.value.trim().toLowerCase();
    const savedIds = getSavedEventIds();
    const visibleEvents = getEvents().filter((event) => {
      const matchesSearch = Object.values(event).join(" ").toLowerCase().includes(searchText);
      const matchesSaved = currentView !== "saved" || savedIds.includes(String(event.id));
      return matchesSearch && matchesSaved;
    });

    eventList.replaceChildren(...visibleEvents.map((event) =>
      createEventCard(
        event,
        savedIds.includes(String(event.id)),
        (id) => {
          toggleSavedEvent(id);
          renderEvents();
        }
      )
    ));
    emptyMessage.hidden = visibleEvents.length > 0;
  }

  function showView(view) {
    currentView = view;
    if (view === "create") {
      history.replaceState(null, "", `${location.pathname}${location.search}#create`);
    } else if (location.hash === "#create") {
      history.replaceState(null, "", `${location.pathname}${location.search}`);
    }

    eventResults.hidden = view === "create";
    createPanel.hidden = view !== "create";
    savedButton.classList.toggle("active", view === "saved");
    createButton.classList.toggle("active", view === "create");

    resultsTitle.textContent = view === "saved" ? "Saved events" : "Explore events";
    resultsCopy.textContent = view === "saved"
      ? "Events you saved in this browser."
      : "Find something happening near you.";

    if (view !== "create") {
      renderEvents();
    }
  }

  searchInput.addEventListener("input", renderEvents);
  searchForm.addEventListener("submit", (event) => event.preventDefault());
  savedButton.addEventListener("click", () => showView(currentView === "saved" ? "all" : "saved"));
  createButton.addEventListener("click", () => showView("create"));
  document.querySelector("#cancel-create").addEventListener("click", () => showView("all"));
  document.querySelector("#log-out").addEventListener("click", () => {
    signOut();
    location.replace("Landing.html");
  });

  initializeCreateForm((event) => {
    searchInput.value = "";
    showView("all");
    resultsCopy.textContent = `${event.name} was added to the event list.`;
  });

  showView(location.hash === "#create" ? "create" : "all");
}
