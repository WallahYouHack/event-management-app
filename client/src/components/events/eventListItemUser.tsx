import React from "react";
import { Link } from "react-router-dom";

interface Event {
  id: string;
  completed: boolean;
  description: string;
  location: string;
  time: string;
  category: string;
}

interface EventListItemUserProps {
  event: Event;
  onCompleted: (id: string) => void;
}

export function EventListItemUser({
  event: { id, completed, description, location, time, category },
  onCompleted,
}: EventListItemUserProps) {
  return (
    <div>
      <div className={"eventListHeader"}>
        <input
          type="checkbox"
          checked={completed}
          onChange={() => onCompleted(id)}
        />
        <div>
          <strong>Description: </strong>
          <span>{description}</span>
          <br />
          <strong>Where: </strong>
          <span>{location}</span>
          <br />
          <strong>Date: </strong>
          <span>{time}</span>
          <br />
          <strong>Category: </strong>
          <span>{category}</span>
        </div>
      </div>
      <div>
        <Link to={`/events/user/${id}`}> details</Link>
      </div>
    </div>
  );
}
