import React from "react";
import { Link } from "react-router-dom";

export function EventListItem({
  event: { id, completed, description, location, time, category },
  onCompleted,
  onChange,
  onDelete,
}) {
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
