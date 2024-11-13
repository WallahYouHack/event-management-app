import { EventList } from "./eventList";
import React from "react";

export function UserEventFrontPage({
  events,
  onChangeEvent,
  onEventCompleted,
}) {
  return (
    <div>
      <h1>Welcome User! Here are your events.</h1>
      <EventList
        events={events}
        onEventCompleted={onEventCompleted}
        onChangeEvent={onChangeEvent}
      />
    </div>
  );
}
