import { EventList } from "./eventList";
import React, { useEffect, useState } from "react";
import { LoginUserButton } from "../app/loginUserButton";

export function UserEventFrontPage({
  events,
  onChangeEvent,
  onEventCompleted,
}) {
  const [user, setUser] = useState();
  const [error, setError] = useState();

  async function loadUser() {
    const res = await fetch("/api/userinfo");
    if (res.ok) {
      setUser(await res.json());
    } else {
      setError(`${res.status} ${res.statusText}`);
    }
  }

  function logout() {
    document.cookie =
      "access_token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    window.location.reload();
  }

  useEffect(() => {
    loadUser();
  }, []);

  if (error) {
    return (
      <>
        <h1>Something went wrong</h1>
        <div>{error}</div>
        <LoginUserButton />
      </>
    );
  }

  if (user) {
    return (
      <>
        <div>Email: {user.email}</div>

        <img src={user.picture} />
        <div>
          <h1>Welcome {user.name}! Here are your events.</h1>
          <EventList
            events={events}
            onEventCompleted={onEventCompleted}
            onChangeEvent={onChangeEvent}
          />
        </div>
        <br />
        <br />
        <br />
        <a href={"/api/login/end_session"}>Log out</a>
      </>
    );
  }

  return (
    <div>
      <h1>Trying to log you in, please wait.</h1>
    </div>
  );
}
