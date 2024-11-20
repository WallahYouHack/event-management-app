import React, { useEffect, useRef, useState } from "react";

export function EditEventDialog({ event, onUpdateEvent, onClose }) {
  const dialogRef = useRef();
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [time, setTime] = useState("");
  const [category, setCategory] = useState("");

  const categories = ["Music", "Sports", "Education", "Technology", "Health"];

  useEffect(() => {
    dialogRef.current.addEventListener("close", onClose);
  }, []);

  useEffect(() => {
    if (event) {
      setDescription(event.description);
      setLocation(event.location);
      setTime(event.time);
      setCategory(event.category);
      dialogRef.current.showModal();
    }
  }, [event?.id]);

  function handleSubmit(e) {
    e.preventDefault();
    onUpdateEvent(event.id, { category, description, location, time });
    dialogRef.current.close();
  }

  return (
    <dialog ref={dialogRef}>
      <form onSubmit={handleSubmit}>
        <h2>Updating category</h2>
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          {categories.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
        <h2>Updating Description</h2>
        <input
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <h2>Updating Location</h2>
        <input value={location} onChange={(e) => setLocation(e.target.value)} />
        <h2>Updating Time</h2>
        <input
          type={"datetime-local"}
          value={time}
          onChange={(e) => setTime(e.target.value)}
        />
        <br />
        <br />
        <button>Update</button>
      </form>
    </dialog>
  );
}
