import React, { useEffect, useState } from "react";
import { AdminEventFrontPage } from "../events/adminEventFrontPage";
import { Route, Routes } from "react-router-dom";
import { EventDetailsPage } from "../events/eventDetailsPage";
import { EventDetailsUser } from "../events/eventDetailsUser";
import { AnonymousEventPage } from "../events/AnonymousEventPage";
import { UserEventFrontPage } from "../events/userEventFrontPage";
import "./index.css";

interface Event {
  id: string;
  completed: boolean;
  description: string;
  location: string;
  time: string;
  category: string;
}

export function EventsApplication() {
  const [events, setEvents] = useState<Event[]>([]);
  const [editingEventId, setEditingEventId] = useState<string | undefined>();
  const activeEvent = events.find((e) => e.id === editingEventId);

  async function loadEvents() {
    const res = await fetch("/api/event");
    if (res.ok) {
      setEvents(await res.json());
    }
  }

  useEffect(() => {
    loadEvents();
  }, []);

  async function handleDeleteEvent(id: string) {
    await fetch(`/api/event/${id}`, {
      method: "DELETE",
    });
    await loadEvents();
  }

  async function handleAddEvent(event: Omit<Event, "id">) {
    await fetch("/api/event", {
      method: "POST",
      body: JSON.stringify(event),
      headers: {
        "Content-Type": "application/json",
      },
    });
    await loadEvents();
  }

  async function putEventUpdate(id: string, update: Partial<Event>) {
    await fetch(`/api/event/${id}`, {
      method: "PUT",
      body: JSON.stringify(update),
      headers: {
        "Content-Type": "application/json",
      },
    });
    await loadEvents();
  }

  async function handleEventCompleted(id: string) {
    await putEventUpdate(id, { completed: true });
  }

  function handleChangeEvent(id: string) {
    setEditingEventId(id);
  }

  function handleCloseDialog() {
    setEditingEventId(undefined);
  }

  async function handleUpdateEvent(id: string, eventDelta: Partial<Event>) {
    await putEventUpdate(id, eventDelta);
  }

  async function handleChangeDelete(id: string) {
    await fetch(`/api/event/${id}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
    });
    await loadEvents();
  }

  return (
    <Routes>
      <Route path="/" element={<AnonymousEventPage />} />
      <Route
        path={"/main"}
        element={
          <AdminEventFrontPage
            onUpdateEvent={handleUpdateEvent}
            onEventCompleted={handleEventCompleted}
            onAddEvent={handleAddEvent}
            onDelete={handleDeleteEvent} // Corrected prop name
            onChangeEvent={handleChangeEvent}
            events={events}
            activeEvent={activeEvent}
            onClose={handleCloseDialog}
          />
        }
      />
      <Route
        path={"/main/user"}
        element={
          <UserEventFrontPage
            onEventCompleted={handleEventCompleted}
            events={events}
            onChangeEvent={handleChangeEvent} // Ensure this prop is included
          />
        }
      />
      <Route
        path={"/events/:id"}
        element={<EventDetailsPage events={events} />}
      />
      <Route
        path={"/events/user/:id"}
        element={<EventDetailsUser events={events} />}
      />
      <Route path={"*"} element={<h2>Not found</h2>} />
    </Routes>
  );
}
