import React from "react";
import { Bar } from 'react-chartjs-2';
import { Chart, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import { Download, RotateCcw } from "lucide-react";

Chart.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const data = {
  labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
  datasets: [
    {
      label: 'Error Count',
      data: [2, 6, 2, 4, 6],
      backgroundColor: '#ef4444',
      borderRadius: 6,
    },
  ],
};

const options = {
  responsive: true,
  plugins: {
    legend: { display: false },
  },
  scales: {
    y: { beginAtZero: true },
  },
};

const AlarmsHistory = () => {
  const alarms = [
    {
      time: "14:32:15",
      code: "A001",
      description: "Safety door open during operation",
      severity: "Error",
      status: "Active",
      action: "Pending",
    },
    {
      time: "14:28:42",
      code: "W002",
      description: "High temperature detected in motor",
      severity: "Warning",
      status: "Cleared",
      action: "Acknowledged",
    },
    {
      time: "14:15:18",
      code: "I003",
      description: "Maintenance cycle completed",
      severity: "Info",
      status: "Cleared",
      action: "Completed",
    },
  ];

  return (
    <div className="p-6 md:px-[70px] bg-gray-50 min-h-screen font-sans overflow-y-auto scrollbar-hide">
      {/* Navbar */}
      <div className="flex justify-between items-center bg-white p-4 rounded-xl mb-6 shadow-md">
        <div>
          <h2 className="text-[22px] font-bold">Alarms & History</h2>
          <div className="mt-2 text-sm text-gray-500">
            {/* <span>Home</span> &gt; <span>Alarms</span> */}
          </div>
        </div>
        <div className="flex items-center">
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium flex items-center text-sm hover:bg-blue-700 transition">
            <Download className="w-4 h-4 mr-2" /> Export CSV
          </button>
          <button className="ml-2 p-2 rounded-lg bg-transparent">
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex gap-5">
        {/* Alarm Log Table */}
        <div className="flex-[3] bg-white p-6 rounded-xl shadow-md hover:shadow-lg hover:-translate-y-1 transition">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-semibold text-lg">Alarm Log</h3>
            <div className="flex gap-3">
              <select className="p-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-blue-600">
                <option>All Severity</option>
              </select>
              <input
                type="date"
                className="p-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-blue-600"
              />
            </div>
          </div>
          <table className="w-full border-collapse">
            <thead>
              <tr className="text-xs uppercase text-gray-700 bg-gray-50">
                <th className="py-3 px-2">Time</th>
                <th className="py-3 px-2">Code</th>
                <th className="py-3 px-2">Description</th>
                <th className="py-3 px-2">Severity</th>
                <th className="py-3 px-2">Status</th>
                <th className="py-3 px-2">Action</th>
              </tr>
            </thead>
            <tbody>
              {alarms.map((alarm, idx) => (
                <tr key={idx} className="hover:bg-gray-100 transition">
                  <td className="py-3 px-2 text-center">{alarm.time}</td>
                  <td className="py-3 px-2 text-center">{alarm.code}</td>
                  <td className="py-3 px-2 text-center">{alarm.description}</td>
                  <td className="py-3 px-2 text-center">
                    <span
                      className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold ${
                        alarm.severity.toLowerCase() === "error"
                          ? "bg-red-100 text-red-700"
                          : alarm.severity.toLowerCase() === "warning"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-blue-100 text-blue-700"
                      }`}
                    >
                      {alarm.severity}
                    </span>
                  </td>
                  <td className="py-3 px-2 text-center">
                    <span
                      className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold ${
                        alarm.status.toLowerCase() === "active"
                          ? "bg-red-100 text-red-700"
                          : "bg-green-100 text-green-700"
                      }`}
                    >
                      {alarm.status}
                    </span>
                  </td>
                  <td className="py-3 px-2 text-center">{alarm.action}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Side Cards */}
        <div className="flex-1 flex flex-col gap-4">
          {/* Alarm Details */}
          <div className="bg-white p-4 rounded-xl shadow-md hover:shadow-lg hover:-translate-y-1 transition">
            <h4 className="font-semibold mb-2">Alarm Details</h4>
            <p className="text-gray-600 text-sm">Select an alarm to view details</p>
          </div>

          {/* Error Statistics */}
          <div className="bg-white p-4 rounded-xl shadow-md hover:shadow-lg hover:-translate-y-1 transition">
            <h4 className="font-semibold mb-2">Error Statistics</h4>
            <p>5 Errors</p>
            <p>12 Warnings</p>
            <p>8 Info</p>
            <div className="mt-3">
              <Bar data={data} options={options} />
            </div>
          </div>

          {/* Preventive Maintenance */}
          <div className="bg-white p-4 rounded-xl shadow-md hover:shadow-lg hover:-translate-y-1 transition">
            <h4 className="font-semibold mb-3">Preventive Maintenance</h4>
            <label className="block mb-3 text-sm">
              <input type="checkbox" className="mr-2" /> Check safety door alignment
            </label>
            <label className="block mb-3 text-sm">
              <input type="checkbox" className="mr-2" /> Inspect motor cooling system
            </label>
            <label className="block text-sm">
              <input type="checkbox" className="mr-2" /> Calibrate temperature sensors
            </label>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AlarmsHistory;
