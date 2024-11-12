import { EventList } from "./eventList";
import { NewEventForm } from "./newEventForm";
import { EditEventDialog } from "./editEventDialog";
import React from "react";

export function EventFrontPage({
  events,
  activeEvent,
  onChangeEvent,
  onUpdateEvent,
  onAddEvent,
  onEventCompleted,
  onClose,
}) {
  return (
    <div>
      <NewEventForm onAddEvent={onAddEvent} />
      <EditEventDialog
        event={activeEvent}
        onUpdateEvent={onUpdateEvent}
        onClose={onClose}
      />
      <h1>Welcome! Here are your events.</h1>
      <EventList
        events={events}
        onEventCompleted={onEventCompleted}
        onChangeEvent={onChangeEvent}
      />
    </div>
  );
}
