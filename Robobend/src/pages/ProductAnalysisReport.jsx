import React from "react";
import { Line, Bar, Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";
import {
  Download,
  TrendingUp,
  Timer,
  AlertTriangle,
  Bell,
  User,
  File,
} from "lucide-react";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Tooltip,
  Legend
);

const ProductAnalysisReport = () => {
  const lineChartData = {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    datasets: [
      {
        label: "This Week",
        data: [200, 300, 250, 400, 350, 300],
        borderColor: "#6366f1",
        backgroundColor: "rgba(99, 102, 241, 0.2)",
        fill: false,
        tension: 0.4,
      },
      {
        label: "Last Week",
        data: [150, 180, 200, 250, 220, 270],
        borderColor: "#22c55e",
        backgroundColor: "rgba(34, 197, 94, 0.2)",
        fill: false,
        tension: 0.4,
      },
    ],
  };

  const barChartData = {
    labels: ["Standard Bend", "Complex Bend", "Multi Bend", "Precision Bend"],
    datasets: [
      {
        label: "Cycle Time",
        data: [2, 5, 7, 4],
        backgroundColor: "#4ade80",
      },
    ],
  };

  const pieChartData = {
    labels: ["Standard Bend", "Complex Bend", "Multi Bend", "Precision Bend"],
    datasets: [
      {
        label: "Most Used Recipes",
        data: [400, 300, 200, 100],
        backgroundColor: ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"],
      },
    ],
  };

  const errorBarChartData = {
    labels: ["Material Feed", "Bend Angle", "Position Error", "Tool Wear", "Calibration"],
    datasets: [
      {
        label: "Error Count",
        data: [12, 8, 15, 5, 2],
        backgroundColor: "#f87171",
      },
    ],
  };

  return (
    <div className="p-6 md:px-16 bg-slate-100 min-h-screen overflow-y-auto">
      {/* Navbar */}
      <div className="flex justify-between items-center bg-white p-4 border-b rounded-xl mb-6">
        <div>
          <strong className="text-2xl font-bold text-gray-900">
            Product Analysis & Reporting
          </strong>
          <div className="text-gray-500 text-base mt-1">
            {/* Home <span className="mx-1">›</span> <span className="font-medium text-gray-900">Analysis</span> */}
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-5 py-2 text-white bg-blue-500 hover:bg-blue-600 rounded-md text-sm font-medium">
            <Download className="w-4 h-4" /> Export Report
          </button>
          <div className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center border text-gray-500 cursor-pointer">
            <User className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
  {[
    {
      label: "Total Produced",
      value: "2,847",
      change: "+12.5% vs last week",
      icon: <TrendingUp className="w-6 h-6" />,
      bgColor: "bg-green-300",
    },
    {
      label: "Avg Cycle Time",
      value: "4.2m",
      change: "-5% improvement",
      icon: <Timer className="w-6 h-6" />,
      bgColor: "bg-yellow-300",
    },
    {
      label: "Scrap/Rework Rate",
      value: "3.8%",
      change: "+1.2% vs target",
      icon: <AlertTriangle className="w-6 h-6" />,
      bgColor: "bg-orange-300",
    },
    {
      label: "Recent Alarms",
      value: "7",
      change: "Last 24 hours",
      icon: <Bell className="w-6 h-6" />,
      bgColor: "bg-red-300",
    },
  ].map((metric, idx) => (
    <div key={idx} className="bg-white p-4 rounded-lg shadow-md flex flex-col">
      <div className="flex justify-between items-center">
        <div>
          <p className="text-sm text-gray-500">{metric.label}</p>
          <h3 className="text-xl font-bold text-gray-900">{metric.value}</h3>
          <span className="text-xs text-gray-400">{metric.change}</span>
        </div>
        <div className={`w-9 h-9 flex items-center justify-center rounded-full ${metric.bgColor}`}>
          {metric.icon}
        </div>
      </div>
    </div>
  ))}
</div>


      {/* Filters */}
      <div className="bg-white p-6 rounded-lg shadow-md mt-6 mb-6 flex flex-wrap gap-4 justify-between">
        {["Date Range", "Product", "Part", "Recipe", "Operator"].map((label, idx) => (
          <div key={idx} className="flex flex-col min-w-[150px] font-medium text-black">
            <label>{label}</label>
            <select className="mt-1 px-5 py-2 border rounded-md text-sm">
              <option>All {label}s</option>
            </select>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white p-4 rounded-md shadow">
          <h4 className="text-lg font-semibold text-gray-800 mb-3">Production Trends</h4>
          <div className="w-full h-[300px]">
            <Line data={lineChartData} />
          </div>
        </div>
        <div className="bg-white p-4 rounded-md shadow">
          <h4 className="text-lg font-semibold text-gray-800 mb-3">Cycle Time Analysis</h4>
          <div className="w-full h-[300px]">
            <Bar data={barChartData} />
          </div>
        </div>
        <div className="bg-white p-4 rounded-md shadow">
          <h4 className="text-lg font-semibold text-gray-800 mb-3">Most Used Recipes</h4>
          <div className="w-full h-[300px] flex items-center justify-center">
            <Pie data={pieChartData} />
          </div>
        </div>
        <div className="bg-white p-4 rounded-md shadow">
          <h4 className="text-lg font-semibold text-gray-800 mb-3">Error Distribution</h4>
          <div className="w-full h-[300px]">
            <Bar data={errorBarChartData} options={{ indexAxis: 'y' }} />
          </div>
        </div>
      </div>

      {/* Recent Jobs */}
      <div className="bg-white p-6 rounded-md shadow mt-6">
        <h4 className="text-lg font-semibold text-gray-800 mb-3">Recent Jobs & Events</h4>
        <table className="w-full border-collapse">
          <thead>
            <tr className="text-gray-700 text-sm font-semibold">
              <th className="py-2">Job ID</th>
              <th>Product</th>
              <th>Part</th>
              <th>Recipe</th>
              <th>Operator</th>
              <th>Cycle Time</th>
              <th>Status</th>
              <th>Timestamp</th>
            </tr>
          </thead>
          <tbody className="text-gray-600 text-sm">
            {[
              ["#2301-001", "Bracket Assembly", "Left Bracket", "Standard Bend", "John Smith", "3.4m", "Complete", "2024-07-08 12:30"],
              ["#2301-002", "Panel Frame", "Side Panel", "Complex Bend", "Sarah Wilson", "6.8m", "In Process", "2024-07-08 11:45"],
              ["#2301-003", "Bracket Assembly", "Right Bracket", "Standard Bend", "John Smith", "3.8m", "Complete", "2024-07-08 10:15"],
            ].map((row, idx) => (
              <tr key={idx}>
                {row.map((cell, cid) => (
                  <td key={cid} className="py-2 border-b text-center">
                    {cid === 6 ? (
                      <span className={cell === "Complete" ? "text-green-600 font-medium" : "text-yellow-500 font-medium"}>
                        {cell}
                      </span>
                    ) : (
                      cell
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <div className="flex justify-end gap-3 mt-4">
          <button className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-md text-sm font-medium">
            <File className="w-4 h-4" /> CSV
          </button>
          <button className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md text-sm font-medium">
            <File className="w-4 h-4" /> PDF
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductAnalysisReport;
