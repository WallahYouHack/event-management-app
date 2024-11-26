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
  onChangeEvent, // This prop is not used in EventListItemUser
}: EventListUserProps) {
  return (
    <div>
      {events.map((event) => (
        <EventListItemUser
          key={event.id}
          event={event}
          onCompleted={onEventCompleted}
          // Remove the onChange prop as it's not defined in EventListItemUser
        />
      ))}
    </div>
  );
}
