import React, { useEffect, useRef, useState } from "react";

interface Event {
  id: string;
  description: string;
  location: string;
  time: string;
  category: string;
}

interface EditEventDialogProps {
  event?: Event; // Make the event prop optional
  onUpdateEvent: (id: string, eventDelta: Partial<Event>) => void;
  onClose: () => void;
}

export function EditEventDialog({
  event,
  onUpdateEvent,
  onClose,
}: EditEventDialogProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [time, setTime] = useState("");
  const [category, setCategory] = useState("");

  const categories = ["Music", "Sports", "Education", "Technology", "Health"];

  useEffect(() => {
    if (dialogRef.current) {
      dialogRef.current.addEventListener("close", onClose);
    }
  }, [onClose]);

  useEffect(() => {
    if (event) {
      setDescription(event.description);
      setLocation(event.location);
      setTime(event.time);
      setCategory(event.category);
      if (dialogRef.current) {
        dialogRef.current.showModal();
      }
    }
  }, [event]);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (event) {
      onUpdateEvent(event.id, { category, description, location, time });
      if (dialogRef.current) {
        dialogRef.current.close();
      }
    }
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
