import React from "react";
import { Link, useParams } from "react-router-dom";

interface Event {
  id: string;
  completed: boolean;
  description: string;
  location: string;
  time: string;
  category: string;
}

interface EventDetailsUserProps {
  events: Event[];
}

export function EventDetailsUser({ events }: EventDetailsUserProps) {
  const { id } = useParams<{ id: string }>();
  const event = events.find((t) => t.id == id);

  if (!event) return null;

  return (
    <div>
      <h1>Details for {event.description}</h1>
      <div>
        <strong>Category: </strong>
        <span>{event.category}</span>
        <br />
        <strong>Description: </strong>
        <span>{event.description}</span>
        <br />
        <strong>Where: </strong>
        <span>{event.location}</span>
        <br />
        <strong>Date: </strong>
        <span>{event.time}</span>
      </div>
      <br />
      <div>
        <Link to={"/main/user"}>Show all events</Link>
      </div>
    </div>
  );
}
