import React from "react";
import { Routes, Route } from "react-router-dom";

const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<EventList />} />
        <Route path="/events/:id" element={<EventDetails />} />
        <Route path="/add-event" element={<EventForm />} />
      </Routes>
    </div>
  );
};

export default App;
