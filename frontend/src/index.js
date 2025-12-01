import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App"; // ✅ keep only this App


const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
