import React, { useEffect, useState } from "react";
import { AdminEventFrontPage } from "../events/adminEventFrontPage";
import { Route, Routes } from "react-router-dom";
import { EventDetailsPage } from "../events/eventDetailsPage";
import { EventDetailsUser } from "../events/eventDetailsUser";
import { AnonymousEventPage } from "../events/AnonymousEventPage";
import { UserEventFrontPage } from "../events/userEventFrontPage";
import { LoginCallback } from "./loginCallback";
import "./index.css";

export function EventsApplication() {
  const [events, setEvents] = useState([]);
  const [editingEventId, setEditingEventId] = useState();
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

  async function handleDeleteEvent(id) {
    await fetch(`/api/event/${id}`, {
      method: "DELETE",
    });
    await loadEvents();
  }

  async function handleAddEvent(event) {
    await fetch("/api/event", {
      method: "POST",
      body: JSON.stringify(event),
      headers: {
        "Content-Type": "application/json",
      },
    });
    await loadEvents();
  }

  async function putEventUpdate(id, update) {
    await fetch(`/api/event/${id}`, {
      method: "PUT",
      body: JSON.stringify(update),
      headers: {
        "Content-Type": "application/json",
      },
    });
    await loadEvents();
  }

  async function handleEventCompleted(id) {
    await putEventUpdate(id, { completed: true });
  }

  function handleChangeEvent(id) {
    setEditingEventId(id);
  }

  async function handleChangeDelete(id) {
    await fetch(`/api/event/${id}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json", // Optional for DELETE, but included for consistency
      },
    });
    await loadEvents();
  }

  function handleCloseDialog() {
    setEditingEventId(undefined);
  }

  async function handleUpdateEvent(id, eventDelta) {
    await putEventUpdate(id, eventDelta);
  }

  return (
    <Routes>
      <Route path="/" element={<AnonymousEventPage />} />
      <Route path={"/login/:provider/callback"} element={<LoginCallback />} />
      <Route
        path={"/main"}
        element={
          <AdminEventFrontPage
            onUpdateEvent={handleUpdateEvent}
            onEventCompleted={handleEventCompleted}
            onAddEvent={handleAddEvent}
            onDeleteEvent={handleDeleteEvent}
            onChangeEvent={handleChangeEvent}
            events={events}
            activeEvent={activeEvent}
            onClose={handleCloseDialog}
            onDelete={handleChangeDelete}
          />
        }
      />
      <Route
        path={"/main/user"}
        element={
          <UserEventFrontPage
            onEventCompleted={handleEventCompleted}
            events={events}
            activeEvent={activeEvent}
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
