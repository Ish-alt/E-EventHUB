const SAVED_EVENTS_KEY = "e-event-hub-saved-events";

export function getSavedEventIds() {
  const savedIds = JSON.parse(localStorage.getItem(SAVED_EVENTS_KEY) || "[]");
  if (!Array.isArray(savedIds)) {
    throw new TypeError("Saved event IDs must be an array.");
  }

  return savedIds.map(String);
}

export function toggleSavedEvent(id) {
  const eventId = String(id);
  const savedIds = getSavedEventIds();
  const updatedIds = savedIds.includes(eventId)
    ? savedIds.filter((savedId) => savedId !== eventId)
    : [...savedIds, eventId];

  localStorage.setItem(SAVED_EVENTS_KEY, JSON.stringify(updatedIds));
  return updatedIds.includes(eventId);
}
