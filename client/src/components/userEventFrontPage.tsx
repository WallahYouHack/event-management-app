import React, { useEffect, useState } from "react";
import { EventListUser } from "./eventListUser";
import { LoginUserButton } from "../app/loginUserButton";
import "../app/index.css";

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
  name: string;
}

interface UserEventFrontPageProps {
  events: Event[];
  onChangeEvent: (id: string) => void;
  onEventCompleted: (id: string) => void;
}

export function UserEventFrontPage({
  events,
  onChangeEvent,
  onEventCompleted,
}: UserEventFrontPageProps) {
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
        <LoginUserButton provider="google">Log in with Google</LoginUserButton>
      </>
    );
  }

  if (user) {
    return (
      <>
        <div>Email: {user.email}</div>
        <img src={user.picture} alt="profile" />
        <div>
          <h1>Welcome {user.name}! Here are your events.</h1>
          <EventListUser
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
      <div className={"spinner"}></div>
    </div>
  );
}
