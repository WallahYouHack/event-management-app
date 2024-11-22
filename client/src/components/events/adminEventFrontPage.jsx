import { EventList } from "./eventList";
import { NewEventForm } from "../admin/newEventForm";
import { EditEventDialog } from "../admin/editEventDialog";
import React, { useEffect, useState } from "react";
import { LoginUserButton } from "../app/loginUserButton";
import { EventListUser } from "./eventListUser";

export function AdminEventFrontPage({
  events,
  activeEvent,
  onChangeEvent,
  onUpdateEvent,
  onAddEvent,
  onEventCompleted,
  onClose,
  onDelete,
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
          <NewEventForm onAddEvent={onAddEvent} />
          <EditEventDialog
            event={activeEvent}
            onUpdateEvent={onUpdateEvent}
            onClose={onClose}
          />

          <h1>Welcome Admin! Here are your events.</h1>
          <EventList
            events={events}
            onEventCompleted={onEventCompleted}
            onChangeEvent={onChangeEvent}
            onDelete={onDelete}
          />
        </div>

        <a href={"/api/login/end_session"}>Log out</a>
      </>
    );
  }

  return <h1>Trying to log in you again</h1>;
}
