import { events as starterEvents } from "./data/events-list.js";

const EVENTS_KEY = "e-event-hub-events";

export function getEvents() {
  const savedEvents = localStorage.getItem(EVENTS_KEY);

  if (savedEvents === null) {
    const firstEvents = starterEvents.map((event) => ({ ...event }));
    localStorage.setItem(EVENTS_KEY, JSON.stringify(firstEvents));
    return firstEvents;
  }

  const events = JSON.parse(savedEvents);
  if (!Array.isArray(events)) {
    throw new TypeError("Saved events must be an array.");
  }

  return events;
}

export function addEvent(event) {
  const events = getEvents();
  const newEvent = {
    ...event,
    id: `event-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
  };

  events.push(newEvent);
  localStorage.setItem(EVENTS_KEY, JSON.stringify(events));
  return newEvent;
}
