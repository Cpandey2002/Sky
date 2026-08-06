import {
  FiPackage,
  FiShoppingCart,
  FiArchive,
  FiBarChart2,
} from "react-icons/fi";

import CompanyChart from "../../Charts/CompanyCharts";
import OutwardChart from "../../Charts/OutwardChart";

const cards = [
  {
    title: "Partial Inward",
    value: "0",
    icon: <FiPackage size={15} />,
  },
  {
    title: "Today's Inward",
    value: "0",
    icon: <FiShoppingCart size={15} />,
  },
  {
    title: "Stock's In Kg",
    value: "14,81,173",
    icon: <FiArchive size={15} />,
  },
  {
    title: "Delivered Orders",
    value: "3859",
    icon: <FiBarChart2 size={15} />,
  },
];

const DashboardHome = () => {
  return (
    <div className="p-6 -ml-8">

      {/* Dashboard Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card, index) => (
          <div
            key={index}
            className="bg-blue-100 rounded-2xl shadow-md p-5 flex justify-between items-center"
          >
            <div>
              <p className="text-violet-500 text-sm font-semibold">
                {card.title}
              </p>

              <h2 className="text-2xl font-bold mt-2">
                {card.value}
              </h2>
            </div>

            <div className="bg-blue-600 text-white p-4 rounded-xl shadow">
              {card.icon}
            </div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        <CompanyChart />
        <OutwardChart />
      </div>

    </div>
  );
};

export default DashboardHome;