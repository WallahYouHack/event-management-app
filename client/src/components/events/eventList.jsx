import React from "react";
import { EventListItem } from "./eventListItem";

export function EventList({
  events,
  onEventCompleted,
  onChangeEvent,
  onDelete,
}) {
  return (
    <div>
      {events.map((event) => (
        <EventListItem
          key={event.id}
          event={event}
          onCompleted={onEventCompleted}
          onChange={onChangeEvent}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
