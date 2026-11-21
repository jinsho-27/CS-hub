
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Admin from "./pages/Admin";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/dashboard"
          element={
            localStorage.getItem("token") ? (
              <Dashboard />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
        <Route
  path="/admin"
  element={
    localStorage.getItem("token") &&
    JSON.parse(localStorage.getItem("user") || "{}").role === "admin" ? (
      <Admin />
    ) : (
      <Navigate to="/login" replace />
    )
  }
/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
