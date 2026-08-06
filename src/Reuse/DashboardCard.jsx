import React from "react";

const DashboardCard = ({ title, value, icon }) => {
  return (
    <div className="bg-[#eef3ff] rounded-2xl shadow-md p-3 flex justify-between items-center hover:shadow-xl transition">

      <div>
        <h4 className="text-blue-700 font-semibold">
          {title}
        </h4>

        <h2 className="text-3xl font-bold mt-3">
          {value}
        </h2>
      </div>

      <div className="w-16 h-16 rounded-2xl bg-blue-600 text-white flex items-center justify-center text-3xl shadow-lg">
        {icon}
      </div>

    </div>
  );
};

export default DashboardCard;