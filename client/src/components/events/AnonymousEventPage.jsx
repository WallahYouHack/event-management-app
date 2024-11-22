import React, { useEffect, useState } from "react";
import { LoginUserButton } from "../app/loginUserButton";
import { LoginAdminButton } from "../app/loginAdminButton";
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
            Description: {event.description} <br />
            Where: {event.location} <br />
            Date: {event.time} <br />
          </p>
        ))}
      </div>
      <LoginUserButton provider={"google"}>Log in med Google</LoginUserButton>
      <br />
      <LoginUserButton provider={"entraid"}>
        Log in med Microsoft
      </LoginUserButton>
    </div>
  );
}
