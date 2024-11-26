import React from "react";
import { EventListItem } from "./eventListItem";

interface Event {
  id: string;
  completed: boolean;
  description: string;
  location: string;
  time: string;
  category: string;
}

interface EventListProps {
  events: Event[];
  onEventCompleted: (id: string) => void;
  onChangeEvent: (id: string) => void;
  onDelete: (id: string) => void;
}

export function EventList({
  events,
  onEventCompleted,
  onChangeEvent,
  onDelete,
}: EventListProps) {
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
