import React, { useEffect, useRef, useState } from "react";

export function EditEventDialog({ event, onUpdateEvent, onClose }) {
  const dialogRef = useRef();
  const [description, setDescription] = useState("");

  useEffect(() => {
    dialogRef.current.addEventListener("close", onClose);
  }, []);

  useEffect(() => {
    if (event) {
      setDescription(event.description);
      dialogRef.current.showModal();
    }
  }, [event?.id]);

  function handleSubmit(e) {
    e.preventDefault();
    onUpdateEvent(event.id, { description });
    dialogRef.current.close();
  }

  return (
    <dialog ref={dialogRef}>
      <form onSubmit={handleSubmit}>
        <h2>Updating {event?.description}</h2>
        <div>
          <input
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>
        <br />
        <button>Update</button>
      </form>
    </dialog>
  );
}
