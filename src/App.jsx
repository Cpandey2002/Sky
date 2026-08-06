import React from "react";
import { Routes, Route } from "react-router-dom";

import Login from "./Components/Pages/Login";
import Dashboard from "./Components/Pages/Dashboard";
import Home from "./Components/Pages/Home";
import Registration from "./Components/Pages/Registration";
import Details from "./Components/Pages/Details";

import UpdateEmployee from "./Components/Pages/UpdateEmployee";
import DashboardHome from "./Components/Pages/DashboardHome";

const App = () => {
  return (
    <Routes>

      {/* Login Page */}
      <Route path="/" element={<Login />} />


      {/* Dashboard Layout */}
     <Route path="/dashboard" element={<Dashboard />}>
     <Route index element={<DashboardHome />} />
  <Route index element={<Home />} />

  <Route
    path="registration"
    element={<Registration />}
  />

  <Route
    path="details"
    element={<Details />}
  />

  {/* 👇 Isko yahan move karo */}
  <Route
    path="update/:id"
    element={<UpdateEmployee />}
  />
</Route>

    </Routes>
  );
};

export default App;