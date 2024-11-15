import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export function UserEventPage() {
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
            <Link to={`/user-events/${event.id}`}>View Details</Link>
          </p>
        ))}
      </div>
    </div>
  );
}
