import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import "./App.css";

import AddProduct from "./Products/AddProduct";
import AddProductCategory from "./Products/AddProductCategory";
import AddSubCategory from "./Products/AddSubCategory";
import DashboardLayout from "./layouts/DashboardLayout"; // ✅ Import layout
// import DescriptionEditor from './components/DescriptionEditor';
// ✅ Protect routes that require login
const PrivateRoute = ({ children }) => {
  const token = localStorage.getItem("token");
  return token ? children : <Navigate to="/" replace />;
};

const App = () => {
  return (
    <Routes>
      {/* ---- Public Route ---- */}
      <Route path="/" element={<Login />} />

      {/* ---- Protected Routes Wrapped with Layout ---- */}
      <Route
        path="/dashboard"
        element={
          <PrivateRoute>
            <DashboardLayout>
              <Dashboard />
            </DashboardLayout>
          </PrivateRoute>
        }
      />
      <Route
        path="/add-product"
        element={
          <PrivateRoute>
            <DashboardLayout>
              <AddProduct />
            </DashboardLayout>
          </PrivateRoute>
        }
      />
      <Route
        path="/category"
        element={
          <PrivateRoute>
            <DashboardLayout>
              <AddProductCategory />
            </DashboardLayout>
          </PrivateRoute>
        }
      />
      <Route
        path="/sub-category"
        element={
          <PrivateRoute>
            <DashboardLayout>
              <AddSubCategory />
            </DashboardLayout>
          </PrivateRoute>
        }
      />
      {/* <Route
        path="/DescriptionEditor"
        element={
          <PrivateRoute>
            <DashboardLayout>
              <DescriptionEditor />
            </DashboardLayout>
          </PrivateRoute>
        }
      /> */}

      {/* ---- Redirect root to dashboard ---- */}
      <Route path="/" element={<Navigate to="/dashboard" replace />} />

      {/* ---- Fallback for unknown routes ---- */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default App;
