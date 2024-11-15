import express from "express";
import { eventApi } from "./eventApi.js";
import * as path from "node:path";
import { MongoClient } from "mongodb";

const app = express();
app.use(express.json());

app.use(express.static("../client/dist"));

const client = new MongoClient(
  "mongodb+srv://rohit20020202:6V2u3OF16yWTUuZX@cluster0.qxhqk.mongodb.net/",
);
client.connect().then(async (connection) => {
  const db = connection.db("arrangement");
  const result = await db
    .collection("events")
    .find({ location: "Bogerud stadium" })
    .toArray();
  console.log(result);
  app.use(eventApi(db));
});

app.use((req, res, next) => {
  if (req.method === "GET" && !req.path.startsWith("/api")) {
    res.sendFile(path.resolve("../client/dist/index.html"));
  } else {
    next();
  }
});

app.listen(process.env.PORT || 3000, () =>
  console.log("Server running on port 3000, http://localhost:3000"),
);
