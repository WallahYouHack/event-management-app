import React, { useEffect, useState } from "react";
import { EventList } from "./eventList";
import { NewEventForm } from "../admin/newEventForm";
import { EditEventDialog } from "../admin/editEventDialog";
import { LoginUserButton } from "../app/loginUserButton";

interface Event {
  id: string;
  completed: boolean;
  description: string;
  location: string;
  time: string;
  category: string;
}

interface User {
  email: string;
  picture: string;
}

interface AdminEventFrontPageProps {
  events: Event[];
  activeEvent: Event | undefined;
  onChangeEvent: (id: string) => void;
  onUpdateEvent: (id: string, eventDelta: Partial<Event>) => void;
  onAddEvent: (event: Omit<Event, "id">) => void;
  onEventCompleted: (id: string) => void;
  onClose: () => void;
  onDelete: (id: string) => void;
}

export function AdminEventFrontPage({
  events,
  activeEvent,
  onChangeEvent,
  onUpdateEvent,
  onAddEvent,
  onEventCompleted,
  onClose,
  onDelete,
}: AdminEventFrontPageProps) {
  const [user, setUser] = useState<User | undefined>();
  const [error, setError] = useState<string | undefined>();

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
        <LoginUserButton provider="entraid">
          Log in with Microsoft
        </LoginUserButton>
      </>
    );
  }

  if (user) {
    return (
      <>
        <div>Email: {user.email}</div>
        <img src={user.picture} alt={"profilepicture"} />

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
      <div className={"spinner"}></div>
    </div>
  );
}
