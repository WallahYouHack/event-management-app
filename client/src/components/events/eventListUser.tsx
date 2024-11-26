import React from "react";
import { EventListItemUser } from "./eventListItemUser";

interface Event {
  id: string;
  completed: boolean;
  description: string;
  location: string;
  time: string;
  category: string;
}

interface EventListUserProps {
  events: Event[];
  onEventCompleted: (id: string) => void;
  onChangeEvent: (id: string) => void;
}

export function EventListUser({
  events,
  onEventCompleted,
}: EventListUserProps) {
  return (
    <div>
      {events.map((event) => (
        <EventListItemUser
          key={event.id}
          event={event}
          onCompleted={onEventCompleted}
        />
      ))}
    </div>
  );
}
