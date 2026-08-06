import React from "react";
import {
  FiBox,
  FiShoppingCart,
  FiHome,
  FiBarChart2,
} from "react-icons/fi";

import DashboardCard from "../../Reuse/DashboardCard";

const Home = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mt-4">

      <DashboardCard
        title="Partial Inward"
        value="0"
        icon={<FiBox />}
      />

      <DashboardCard
        title="Today's Inward"
        value="0"
        icon={<FiShoppingCart />}
      />

      <DashboardCard
        title="Stock's In Kg"
        value="14,81,173"
        icon={<FiHome />}
      />

      <DashboardCard
        title="Delivered Orders"
        value="3859"
        icon={<FiBarChart2 />}
      />

    </div>
  );
};

export default Home;