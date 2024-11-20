import React from "react";
import { EventListItemUser } from "./eventListItemUser";

export function EventListUser({ events, onEventCompleted, onChangeEvent }) {
  return (
    <div>
      {events.map((event) => (
        <EventListItemUser
          key={event.id}
          event={event}
          onCompleted={onEventCompleted}
          onChange={onChangeEvent}
        />
      ))}
    </div>
  );
}
