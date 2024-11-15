import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export function AnonymousEventPage() {
  const [events, setEvents] = useState([]);

  async function loadEvents() {
    const res = await fetch("/api/event");
    if (res.ok) {
      setEvents(await res.json());
    }
  }

  useEffect(() => {
    loadEvents();
  }, []);

  return (
    <div>
      <h2>Events for Anonymous Users</h2>
      <div>
        {events.map((event) => (
          <p key={event.id}>
            {event.description} - {event.location} on {event.time}
          </p>
        ))}
      </div>
      <Link to="/main">
        <button>Log in as Admin</button>
      </Link>
      <br />
      <Link to="/main/user">
        <button>Log in as user</button>
      </Link>
    </div>
  );
}
