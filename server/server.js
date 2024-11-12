import express from "express";
import { eventApi } from "./eventApi.js";
import * as path from "node:path";

const app = express();
app.use(express.json());
app.use(eventApi);
app.use(express.static("../client/dist"));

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
