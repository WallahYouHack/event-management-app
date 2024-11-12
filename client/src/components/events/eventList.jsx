import React from "react";
import { EventListItem } from "./eventListItem";

export function EventList({ events, onEventCompleted, onChangeEvent }) {
  return (
    <div>
      <h2>
        Completed {events.filter((t) => t.completed).length} of {events.length}
      </h2>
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
