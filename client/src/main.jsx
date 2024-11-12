import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Link, Route, Router, Routes } from "react-router-dom";

const root = ReactDOM.createRoot(document.getElementById("root"));

function FrontPage() {
  return (
    <>
      <h2>List of events:</h2>

      <div>
        <Link to={`/events/`}>
          <p>Login in with google</p>
        </Link>
        <Link>
          <p>Login in as admin</p>
        </Link>
      </div>
    </>
  );
}

function Application() {
  return (
    <Routes>
      <Route path={"/"} element={<FrontPage />} />
    </Routes>
  );
}

root.render(
  <BrowserRouter>
    <Application />
  </BrowserRouter>,
);
