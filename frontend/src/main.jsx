// main.jsx
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./App"; // layout with header/footer
import Home from "./pages/Home";
import Login from "./pages/Login";
import Success from "./pages/Success";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Routes>
      {/* ✅ Login is outside layout — no header/footer */}
      <Route path="/login" element={<Login />} />

      {/* ✅ Other pages inside layout */}
      <Route path="/" element={<App />}>
        <Route index element={<Home />} />
        <Route path="success" element={<Success />} />
      </Route>
    </Routes>
  </BrowserRouter>
);
