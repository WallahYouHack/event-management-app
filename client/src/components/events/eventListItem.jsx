import React from "react";
import { Link } from "react-router-dom";

export function EventListItem({
  event: { id, completed, description },
  onCompleted,
  onChange,
}) {
  return (
    <div>
      <div className={"eventListHeader"}>
        <input
          type="checkbox"
          checked={completed}
          onChange={() => onCompleted(id)}
        />
        {description} <br />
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
        -<Link to={`/events/${id}`}> details</Link>
      </div>
    </div>
  );
}
