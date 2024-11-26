import React, { useState } from "react";

interface NewEventFormProps {
  onAddEvent: (event: Omit<Event, "id">) => void;
}

interface Event {
  description: string;
  location: string;
  time: string;
  category: string;
  completed: boolean;
}

export function NewEventForm({ onAddEvent }: NewEventFormProps) {
  const [description, setDescription] = useState<string>("");
  const [location, setLocation] = useState<string>("");
  const [time, setTime] = useState<string>("");
  const [category, setCategory] = useState<string>("Technology");

  const categories = ["Music", "Sports", "Education", "Technology", "Health"];

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    onAddEvent({ category, description, completed: false, location, time });
    setDescription("");
    setLocation("");
    setTime("");
    setCategory("Technology");
  }

  return (
    <form onSubmit={handleSubmit}>
      <h1>Add new event</h1>
      <div>
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          {categories.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
        <br />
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
