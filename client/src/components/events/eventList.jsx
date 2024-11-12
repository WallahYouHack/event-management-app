import React from "react";
import { EventListItem } from "./eventListItem";

export function EventList({ events, onEventCompleted, onChangeEvent }) {
  return (
    <div>
      {events.map((event) => (
        <EventListItem
          key={event.id}
          event={event}
          onCompleted={onEventCompleted}
          onChange={onChangeEvent}
        />
      ))}
    </div>
  );
}
