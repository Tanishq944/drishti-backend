import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Dashboard from "./components/Dashboard";
import CameraFeed from "./components/CameraFeed";

function App() {
  return (
    <Router>
      <Navbar />

      <Routes>
        <Route path="/" element={<CameraFeed />} />
        <Route path="/Dashboard" element={<Dashboard />} />
      </Routes>
    </Router>
  );
}

export default App;
