import { EventList } from "./eventList";
import { NewEventForm } from "../admin/newEventForm";
import { EditEventDialog } from "../admin/editEventDialog";
import React from "react";

export function AdminEventFrontPage({
  events,
  activeEvent,
  onChangeEvent,
  onUpdateEvent,
  onAddEvent,
  onEventCompleted,
  onClose,
  onDelete,
}) {
  return (
    <div>
      <NewEventForm onAddEvent={onAddEvent} />
      <EditEventDialog
        event={activeEvent}
        onUpdateEvent={onUpdateEvent}
        onClose={onClose}
      />

      <h1>Welcome Admin! Here are your events.</h1>
      <EventList
        events={events}
        onEventCompleted={onEventCompleted}
        onChangeEvent={onChangeEvent}
        onDelete={onDelete}
      />
    </div>
  );
}
