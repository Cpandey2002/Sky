import React from "react";

const Header = () => {
  return (
    <div className="bg-gradient-to-r from-blue-700 to-slate-900 rounded-3xl px-4 py-3 flex justify-between items-center shadow-lg mb-5">

      <h1 className="text-white text-3xl font-bold">
        Inventory Management System
      </h1>

      <div className="flex items-center gap-5">
        <div className="text-right">
          <p className="text-gray-300 text-lg">
            Welcome Back,
          </p>

          <h2 className="text-white text-xl font-bold">
            Amit Ganuwala
          </h2>
        </div>

        <div className="w-20 h-20 rounded-full bg-blue-500 flex items-center justify-center">
          <span className="text-white text-3xl font-bold">
            AG
          </span>
        </div>
      </div>

    </div>
  );
};

export default Header;