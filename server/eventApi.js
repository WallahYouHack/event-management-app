import express from "express";

const events = [
  { id: 1, description: "Event1", completed: false },
  { id: 2, description: "Event2", completed: false },
  { id: 3, description: "Event3", completed: true },
];

export const eventApi = new express.Router();
eventApi.get("/api/event", (req, res) => {
  res.send(events);
});
eventApi.post("/api/event", (req, res) => {
  const { description, completed } = req.body;
  events.push({
    id: events.length + 1,
    description,
    completed,
  });
  res.sendStatus(201);
});
eventApi.put("/api/event/:id", (req, res) => {
  const { id } = req.params;
  const { completed, description } = req.body;
  // noinspection EqualityComparisonWithCoercionJS
  const index = events.findIndex((t) => t.id == id);
  if (completed) events[index].completed = completed;
  if (description) events[index].description = description;
  res.sendStatus(201);
});
