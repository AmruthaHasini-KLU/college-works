// src/routes/approutes.jsx
import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home/home";
import Login from "../pages/Auth/login";
import Signup from "../pages/Auth/signup";
import LenderDashboard from "../pages/dashboard/lender/lenderdashboard";
import AdminDashboard from "../pages/dashboard/admin/admindashboard";
import BorrowerDashboard from "../pages/dashboard/borrower/borrowerdashboard";
import AnalystDashboard from "../pages/dashboard/analyst/analystdashboard";
import { ProtectedRoute } from "./protectedroute";

export const AppRoutes = () => (
  <Routes>
    {/* Public Routes */}
    <Route path="/" element={<Home />} />
    <Route path="/login" element={<Login />} />
    <Route path="/signup" element={<Signup />} />

    {/* Protected Dashboard Routes */}
    <Route
      path="/dashboard/lender"
      element={
        <ProtectedRoute allowedRoles={["lender"]}>
          <LenderDashboard />
        </ProtectedRoute>
      }
    />
    <Route
      path="/dashboard/admin"
      element={
        <ProtectedRoute allowedRoles={["admin"]}>
          <AdminDashboard />
        </ProtectedRoute>
      }
    />
    <Route
      path="/dashboard/borrower"
      element={
        <ProtectedRoute allowedRoles={["borrower"]}>
          <BorrowerDashboard />
        </ProtectedRoute>
      }
    />
    <Route
      path="/dashboard/analyst"
      element={
        <ProtectedRoute allowedRoles={["analyst"]}>
          <AnalystDashboard />
        </ProtectedRoute>
      }
    />
  </Routes>
);
