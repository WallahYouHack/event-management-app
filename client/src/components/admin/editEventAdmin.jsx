import { Route, Routes } from "react-router-dom";
import { AdminEventFrontPage } from "../events/adminEventFrontPage";
import { EventDetailsPage } from "../events/eventDetailsPage";
import React from "react";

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
async function handleUpdateEvent(id, eventDelta) {
  await putEventUpdate(id, eventDelta);
}

return (
  <Routes>
    <Route
      path={"/main"}
      element={
        <AdminEventFrontPage
          onUpdateEvent={handleUpdateEvent}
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
    <Route path={"*"} element={<h2>Not found</h2>} />
  </Routes>
);
