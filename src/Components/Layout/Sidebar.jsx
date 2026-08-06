import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  FiLogOut,
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";

const Sidebar = ({ menu, sidebarOpen, setSidebarOpen }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div
      className={`${
        sidebarOpen ? "w-60" : "w-20"
      } relative h-[90vh] bg-gradient-to-b from-blue-700 to-gray-900 text-white flex flex-col shadow-xl m-2 rounded-2xl transition-all duration-300 ease-in-out`}
    >
      {/* Toggle Button */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="absolute top-4 right-3 z-10 w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center"
      >
        {sidebarOpen ? (
          <FiChevronLeft size={18} />
        ) : (
          <FiChevronRight size={18} />
        )}
      </button>

      {/* Logo */}
      <div className="border-b border-white/10 px-4 pt-5 pb-4 min-h-[90px]">
        {sidebarOpen ? (
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-blue-700 font-bold text-xl">
              AG
            </div>

            <div>
              <h2 className="text-xl font-bold">Ideal Panel</h2>
              <p className="text-xs text-gray-200">
                Inventory Suite
              </p>
            </div>
          </div>
        ) : (
          <div className="flex justify-center mt-8">
            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-blue-700 font-bold">
              AG
            </div>
          </div>
        )}
      </div>

      {/* Menu */}
      <div className="flex-1 p-3">
        {menu.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === "/dashboard"}
            className={({ isActive }) =>
              `flex items-center ${
                sidebarOpen
                  ? "gap-3 px-3 justify-start"
                  : "justify-center"
              } py-3 rounded-xl mb-3 transition-all duration-200 ${
                isActive
                  ? "bg-orange-500"
                  : "hover:bg-white/10"
              }`
            }
          >
            <span className="text-xl">{item.icon}</span>

            {sidebarOpen && <span>{item.name}</span>}
          </NavLink>
        ))}
      </div>

      {/* Logout */}
      <div className="p-4">
        <button
          onClick={handleLogout}
          className={`${
            sidebarOpen
              ? "w-full bg-orange-500 hover:bg-orange-600"
              : "w-full bg-orange-500 hover:bg-orange-600"
          } py-3 rounded-xl flex items-center justify-start px-4 gap-3 transition-all`}
        >
          <FiLogOut />

          {sidebarOpen && <span>Logout</span>}
        </button>
      </div>
    </div>
  );
};

export default Sidebar;