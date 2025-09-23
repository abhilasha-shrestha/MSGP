import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import RoleSelection from "./components/RoleSelection";
import LandingPage from "./components/LandingPage";
import AdminDashboard from "./components/AdminDashboard";
import Registrations from "./components/Registrations";
import CollectionLogs from "./components/CollectionLogs";
import Payments from "./components/Payments";
import Reports from "./components/Reports";
import Settings from "./components/Settings";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<RoleSelection />} />
        <Route path="/admin-login" element={<LandingPage />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/registrations" element={<Registrations />} />
        <Route path="/collection-logs" element={<CollectionLogs />} />
        <Route path="/payments" element={<Payments />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/settings" element={<Settings />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
