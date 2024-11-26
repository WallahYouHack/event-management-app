import express from "express";
import { eventApi } from "./eventApi.js";
import * as path from "node:path";
import { MongoClient } from "mongodb";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";

dotenv.config();

const GOOGLE_CLIENT_ID = process.env.GOOGLE_CLIENT_ID;
const GOOGLE_CLIENT_SECRET = process.env.GOOGLE_CLIENT_SECRET;
const ENTRAID_CLIENT_ID = process.env.ENTRAID_CLIENT_ID;
const ENTRAID_CLIENT_SECRET = process.env.ENTRAID_CLIENT_SECRET;

const app = express();

app.use(express.json());
app.use(express.json());
app.use(cookieParser());
app.use(express.static("../client/dist"));

const client = new MongoClient(process.env.MONGO_URI);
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

app.use((req, res, next) => {
  req.origin =
    (req.headers["x-forwarded-proto"] || req.protocol) +
    "://" +
    (req.headers["x-forwarded-host"] || req.headers.host);
  next();
});

app.get("/api/userinfo", async (req, res) => {
  const { access_token, discovery_endpoint } = req.cookies;

  if (access_token) {
    const configuration = await fetch(discovery_endpoint);
    const { userinfo_endpoint } = await configuration.json();
    console.log({ discovery_endpoint, userinfo_endpoint });
    const userinfoRes = await fetch(userinfo_endpoint, {
      headers: {
        Authorization: `Bearer ${access_token}`,
      },
    });
    res.status(userinfoRes.status).json(await userinfoRes.json());
    return;
  }

  res.sendStatus(401); // unauthorized
});
app.post("/api/login", (req, res) => {
  const { access_token, discovery_endpoint } = req.body;
  res.cookie("access_token", access_token);
  res.cookie("discovery_endpoint", discovery_endpoint);
  res.sendStatus(201);
});

app.get("/api/login/end_session", async (req, res) => {
  res.clearCookie("access_token");
  res.redirect("/");
});

app.get("/api/login/google/start", async (req, res) => {
  const discovery_endpoint =
    "https://accounts.google.com/.well-known/openid-configuration";
  const client_id = GOOGLE_CLIENT_ID;
  const configuration = await fetch(discovery_endpoint);
  const { authorization_endpoint } = await configuration.json();
  const parameters = {
    response_type: "code",
    scope: "profile email",
    client_id,
    redirect_uri: req.origin + "/api/login/google/callback",
  };
  console.log("hei:" + req.origin);
  const authorization_url = `${authorization_endpoint}?${new URLSearchParams(parameters)}`;
  console.log("auth log:" + authorization_url.toString());
  res.redirect(authorization_url);
});

app.get("/api/login/entraid/start", async (req, res) => {
  const discovery_endpoint =
    "https://login.microsoftonline.com/organizations/v2.0/.well-known/openid-configuration";
  const client_id = ENTRAID_CLIENT_ID;
  const configuration = await fetch(discovery_endpoint);
  const { authorization_endpoint } = await configuration.json();
  const parameters = {
    response_type: "code",
    scope: "openid profile email",
    client_id,
    redirect_uri: req.origin + "/api/login/entraid/callback",
  };
  const authorization_url = `${authorization_endpoint}?${new URLSearchParams(parameters)}`;
  res.redirect(authorization_url);
});

app.get("/api/login/entraid/callback", async (req, res) => {
  const { error, error_description, code } = req.query;

  if (error) {
    return res.json({
      status: "error",
      error,
      error_description,
    });
  }
  if (code) {
    const discovery_endpoint =
      "https://login.microsoftonline.com/organizations/v2.0/.well-known/openid-configuration";
    const configuration = await fetch(discovery_endpoint);
    const { token_endpoint } = await configuration.json();

    const tokenResult = await fetch(token_endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({
        grant_type: "authorization_code",
        client_id: ENTRAID_CLIENT_ID,
        client_secret: ENTRAID_CLIENT_SECRET,
        code,
        redirect_uri: req.origin + "/api/login/entraid/callback",
      }),
    });
    if (tokenResult.ok) {
      const { access_token } = await tokenResult.json();

      res.cookie("access_token", access_token);
      res.cookie("discovery_endpoint", discovery_endpoint);

      return res.redirect("/main");
    } else {
      return res.json({
        status: "error",
        json: await tokenResult.json(),
      });
    }
  }

  res.json({
    hello: "world",
  });
});

app.get("/api/login/google/callback", async (req, res) => {
  const { error, error_description, code } = req.query;
  console.log("melding: " + error);

  if (error) {
    return res.json({
      status: "error",
      error,
      error_description,
    });
  }
  if (code) {
    const discovery_endpoint =
      "https://accounts.google.com/.well-known/openid-configuration";
    const configuration = await fetch(discovery_endpoint);
    const { token_endpoint } = await configuration.json();

    const tokenResult = await fetch(token_endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({
        grant_type: "authorization_code",
        client_id: GOOGLE_CLIENT_ID,
        client_secret: GOOGLE_CLIENT_SECRET,
        code,
        redirect_uri:
          req.protocol +
          "://" +
          req.headers.host +
          "/api/login/google/callback",
      }),
    });
    if (tokenResult.ok) {
      const { access_token } = await tokenResult.json();

      res.cookie("access_token", access_token);
      res.cookie("discovery_endpoint", discovery_endpoint);

      return res.redirect("/main/user"); // funker ikke med /main/user her
    } else {
      return res.json({
        status: "error",
        json: await tokenResult.json(),
      });
    }
  }

  res.json({
    hello: "world",
  });
});

app.listen(process.env.PORT || 3000, () =>
  console.log("Server running on port 3000, http://localhost:3000"),
);
