import { EventList } from "./eventList";
import { NewEventForm } from "../admin/newEventForm";
import { EditEventDialog } from "../admin/editEventDialog";
import React from "react";
import { Link } from "react-router-dom";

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
      <Link to={`/events/`}>
        <p>Login in with google</p>
      </Link>
      <Link>
        <p>Login in as admin</p>
      </Link>
    </div>
  );
}
