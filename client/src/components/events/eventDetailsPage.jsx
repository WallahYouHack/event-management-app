import React from "react";
import { Link, useParams } from "react-router-dom";

export function EventDetailsPage({ events }) {
  const { id } = useParams();
  const event = events.find((t) => t.id == id);

  if (!event) return null;

  return (
    <div>
      <h1>Details for {event.description}</h1>
      <div>
        <strong>Description: </strong>
        <span>{event.description}</span>
        <br />
        <strong>Where: </strong>
        <span>{event.location}</span>
        <br />
        <strong>Date: </strong>
        <span>{event.time}</span>
        <strong>Category: </strong>
        <span>{event.category}</span>
      </div>
      <br />
      <div>
        <Link to={"/main"}>Show all events</Link>
      </div>
    </div>
  );
}
