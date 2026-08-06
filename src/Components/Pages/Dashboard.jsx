import React, { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "../Layout/Sidebar";
import Header from "../Layout/Header";

import {
  FiGrid,
  FiFileText,
  FiList,
} from "react-icons/fi";

const Dashboard = () => {
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const showHeader = !location.pathname.startsWith("/dashboard/update");

  const menu = [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: <FiGrid />,
    },
    {
      name: "Registration",
      path: "/dashboard/registration",
      icon: <FiFileText />,
    },
    {
      name: "Details",
      path: "/dashboard/details",
      icon: <FiList />,
    },
  ];

  return (
    <div className="flex bg-gray-100 h-screen">

    <Sidebar
  menu={menu}
  sidebarOpen={sidebarOpen}
  setSidebarOpen={setSidebarOpen}
/>

      <div className="flex-1 flex flex-col p-6 overflow-hidden relative">

       

        {showHeader && (
          <div className="mb-6 flex-shrink-0">
            <Header />
          </div>
        )}

        <div className="flex-1 overflow-y-auto">
          <Outlet />
        </div>

        <div className="grid grid-cols-2 gap-6 mt-6">

    

</div>

      </div>

    </div>
  );
};

export default Dashboard;