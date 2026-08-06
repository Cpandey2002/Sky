import React from "react";
import { useLocation } from "react-router-dom";

const Header = () => {
  const location = useLocation();

  // Sirf Details page par header hide
  // if (location.pathname === "/dashboard/details") {
  //   return null;
  // }

  return (
    <div className="w-full bg-gradient-to-r from-blue-700 to-gray-900 rounded-xl shadow-lg p-4 flex justify-between items-center -ml-2">

      <div>
        <h1 className="text-xl font-bold text-white">
          Inventory Management
        </h1>

        {location.pathname === "/dashboard" && (
          <p className="text-gray-200 mt-2 text-xl">
            Welcome to your dashboard
          </p>
        )}
      </div>

      <div className="flex items-center gap-4">
        <div className="text-right">
          <p className="text-gray-300">Welcome Back,</p>
          <h2 className="text-white text-xl font-semibold">
            Amit Ganuwala
          </h2>
        </div>

        <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white text-xl font-bold">
          AG
        </div>
      </div>

    </div>
  );
};

export default Header;