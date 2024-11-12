import express from "express";

const events = [
  {
    id: 1,
    description: "Event1",
    completed: false,
    location: "HK",
    time: "2000-01-01",
  },
  {
    id: 2,
    description: "Event2",
    completed: false,
    location: "HK",
    time: "2000-01-01",
  },
  {
    id: 3,
    description: "Event3",
    completed: true,
    location: "KH",
    time: "2020-01-01",
  },
];

export const eventApi = new express.Router();
eventApi.get("/api/event", (req, res) => {
  res.send(events);
});

eventApi.post("/api/event", (req, res) => {
  const { description, completed, location, time } = req.body;
  events.push({
    id: events.length + 1,
    description,
    completed,
    location,
    time,
  });
  res.sendStatus(201);
});
eventApi.put("/api/event/:id", (req, res) => {
  const { id } = req.params;
  const { completed, description, location, time } = req.body;
  // noinspection EqualityComparisonWithCoercionJS
  const index = events.findIndex((t) => t.id == id);
  if (completed) events[index].completed = completed;
  if (description) events[index].description = description;
  if (location) events[index].location = location;
  if (time) events[index].time = time;
  res.sendStatus(201);
});
