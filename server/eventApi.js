import express from "express";

const events = [
  {
    id: 1,
    description: "Football match",
    completed: false,
    location: "Viking stadium",
    time: "2000-01-01",
  },
  {
    id: 2,
    description: "Birthday celebration",
    completed: false,
    location: "Home",
    time: "2000-01-01",
  },
  {
    id: 3,
    description: "Lecture",
    completed: true,
    location: "Høyskolen Kristiania",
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
