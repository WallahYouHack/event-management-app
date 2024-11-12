import React, { useState } from "react";

export function NewEventForm({ onAddEvent }) {
  const [description, setDescription] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    onAddEvent({ description, completed: false });
    setDescription("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <h1>Add new event</h1>
      <div>
        <input
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          autoFocus={true}
        />
        <button>Add</button>
      </div>
      <hr />
    </form>
  );
}
