import React, { useState } from "react";

export function NewEventForm({ onAddEvent }) {
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [time, setTime] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    onAddEvent({ description, completed: false, location, time });
    setDescription("");
    setLocation("");
    setTime("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <h1>Add new event</h1>
      <div>
        <input
          value={description}
          placeholder={"description"}
          onChange={(e) => setDescription(e.target.value)}
          autoFocus={true}
        />
        <br />
        <input
          value={location}
          placeholder={"location"}
          onChange={(e) => setLocation(e.target.value)}
        />
        <br />
        <input
          type={"datetime-local"}
          value={time}
          placeholder={"time"}
          onChange={(e) => setTime(e.target.value)}
        />
        <br />
        <button>Add</button>
      </div>
      <hr />
    </form>
  );
}
