import express from "express";

const cloneEvents = [];

export function eventApi(db) {
  const router = express.Router();

  router.get("/api/event", async (req, res) => {
    const events = await db.collection("events").find({}).toArray();
    res.send(events);
    cloneEvents.length = 0;
    cloneEvents.push(...events);
  });

  router.post("/api/event", async (req, res) => {
    const { category, description, completed, location, time } = req.body;

    try {
      const newId = cloneEvents.length + 1;

      const result = await db.collection("events").insertOne({
        id: newId,
        category,
        description,
        completed,
        location,
        time,
      });

      cloneEvents.push({
        id: newId,
        category,
        description,
        completed,
        location,
        time,
      });

      res.status(201).send(result);
    } catch (error) {
      console.error("Error inserting event:", error);
      res.status(500).send("Failed to insert event");
    }
  });

  router.put("/api/event/:id", async (req, res) => {
    const { id } = req.params;
    const { category, completed, description, location, time } = req.body;
    try {
      const updateFields = {};
      if (completed !== undefined) updateFields.completed = completed;
      if (description) updateFields.description = description;
      if (location) updateFields.location = location;
      if (time) updateFields.time = time;
      if (category) updateFields.category = category;

      const result = await db
        .collection("events")
        .updateOne({ id: parseInt(id) }, { $set: updateFields });

      if (result.matchedCount === 0) {
        res.status(404).send("Event not found");
      } else {
        res.sendStatus(200);
      }
    } catch (error) {
      console.error("Error updating event:", error);
      res.status(500).send("Failed to update event");
    }
  });

  router.delete("/api/event/:id", async (req, res) => {
    const { id } = req.params;

    try {
      const result = await db
        .collection("events")
        .deleteOne({ id: parseInt(id) });

      if (result.deletedCount === 0) {
        res.status(404).send("Event not found");
      } else {
        const index = cloneEvents.findIndex(
          (event) => event.id === parseInt(id),
        );
        if (index > -1) {
          cloneEvents.splice(index, 1);
        }
        res.sendStatus(200);
      }
    } catch (error) {
      console.error("Error deleting event:", error);
      res.status(500).send("Failed to delete event");
    }
  });

  return router;
}
