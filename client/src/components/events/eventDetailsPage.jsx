import React from "react";
import { Link, useParams } from "react-router-dom";

export function EventDetailsPage({ events }) {
  const { id } = useParams();
  const event = events.find((t) => t.id == id);

  if (!event) return null;

  return (
    <div>
      <h2>Details for event {id}</h2>
      <div>
        <strong>Description </strong>
        <span>{event.description}</span>
      </div>
      <br />
      <div>
        <strong>Done? </strong>
        <span>{event.completed ? "true" : "false"}</span>
      </div>
      <br />
      <div>
        <Link to={"/"}>Show all events</Link>
      </div>
    </div>
  );
}
