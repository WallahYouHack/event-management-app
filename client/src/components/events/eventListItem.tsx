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

interface EventListItemProps {
  event: Event;
  onCompleted: (id: string) => void;
  onChange: (id: string) => void;
  onDelete: (id: string) => void;
}

export function EventListItem({
  event: { id, completed, description, location, time, category },
  onCompleted,
  onChange,
  onDelete,
}: EventListItemProps) {
  return (
    <div>
      <div className={"eventListHeader"}>
        <input
          type="checkbox"
          checked={completed}
          onChange={() => onCompleted(id)}
        />
        <div>
          <strong>Category: </strong>
          <span>{category}</span>
          <br />
          <strong>Description: </strong>
          <span>{description}</span>
          <br />
          <strong>Where: </strong>
          <span>{location}</span>
          <br />
          <strong>Date: </strong>
          <span>{time}</span>
        </div>
      </div>
      <div>
        <a
          href={"#"}
          onClick={(e) => {
            e.preventDefault();
            onChange(id);
          }}
        >
          {" "}
          update{" "}
        </a>{" "}
        -<Link to={`/events/${id}`}> details </Link>-{" "}
        <a
          href={"#"}
          onClick={(e) => {
            e.preventDefault();
            onDelete(id);
          }}
        >
          {" "}
          delete{" "}
        </a>{" "}
      </div>
    </div>
  );
}
