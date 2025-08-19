import React, { useEffect, useState } from "react";

import {
  User,
  Clock,
  PlayCircle,
  PauseCircle,
  Play,
  StopCircle,
  LoaderCircle,
  AlertTriangle,
  List,
  FileText,
  CheckCircle,
  RefreshCw,
  Hourglass,
} from "lucide-react";
import WarningAmberIcon from '@mui/icons-material/WarningAmber';

const ActiveJobMonitor = () => {
  const [currentTime, setCurrentTime] = useState("");

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const formattedTime = now.toLocaleTimeString("en-US", { hour12: false });
      setCurrentTime(formattedTime);
    };

    updateClock();
    const timer = setInterval(updateClock, 1000);

    return () => clearInterval(timer);
  }, []);
   

const [operatorName, setOperatorName] = useState("");

useEffect(() => {
  const storedName = localStorage.getItem("operatorName");
  if (storedName) {
    setOperatorName(storedName);
  }
}, []);



  const [activeRecipe, setActiveRecipe] = useState(null);

useEffect(() => {
  const stored = localStorage.getItem("activeRecipe");
  if (stored) {
    setActiveRecipe(JSON.parse(stored));
  }
}, []);


  return (
    <div className="min-h-screen overflow-y-auto p-6 md:px-[70px] bg-gray-50 text-gray-900">
      {/* Navbar */}
      <header className="flex justify-between items-center bg-white p-4 border-b mb-6 rounded-xl">
        <div className="flex flex-col">
          <strong className="text-2xl font-bold">Active Job Monitor</strong>
          <nav className="text-gray-500 text-base mt-1">
            {/* <span>Home</span> / <span>Jobs</span> / <span className="font-medium text-gray-900">Monitor</span> */}
          </nav>
        </div>

        <div className="flex items-center gap-3 text-sm text-gray-700">
          <div className="w-9 h-9 bg-gray-100 rounded-full flex items-center justify-center">
            <User className="w-4 h-4" />
          </div>
          <span>Operator : {operatorName || "Unknown"}</span>

          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            {currentTime}
          </div>
        </div>
      </header>

      {/* Job Info */}
      <section className="bg-white rounded-xl shadow-md p-6 flex justify-between items-start mb-8">
        <div className="flex-1 max-w-[65%]">
          <h3 className="text-lg font-semibold">
  Recipe: {activeRecipe?.recipe_name || "No recipe selected"}
</h3>
          <p className="text-gray-500 mt-1">Job #JB-2024-0847</p>
          <div className="bg-gray-200 rounded-md h-2 my-4 overflow-hidden">
            <div className="bg-blue-600 h-full" style={{ width: '68%' }}></div>
          </div>
          <div className="flex justify-between text-center mt-3">
            <div>
              <strong>15</strong>
              <p className="text-xs text-gray-500 mt-1">Completed</p>
            </div>
            <div>
              <strong>7</strong>
              <p className="text-xs text-gray-500 mt-1">Remaining</p>
            </div>
            <div>
              <strong>22</strong>
              <p className="text-xs text-gray-500 mt-1">Total Steps</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 min-w-[220px]">
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-2 bg-green-100 text-green-800 px-3 py-1 rounded-full font-medium text-sm">
              <PlayCircle className="w-4 h-4" /> Running
            </span>
            <span className="text-sm text-gray-500 font-medium">Started: 14:15:32</span>
          </div>

          <button className="w-[270px] px-4 py-3 rounded-md font-semibold text-white bg-yellow-400 hover:opacity-95">
            <PauseCircle className="inline w-4 h-4 mr-2" /> Pause Job
          </button>
          <button className="w-[270px] px-4 py-3 rounded-md font-semibold text-white bg-green-500 hover:opacity-95">
            <Play className="inline w-4 h-4 mr-2" /> Resume Job
          </button>
          <button className="w-[270px] px-4 py-3 rounded-md font-semibold text-white bg-red-500 hover:opacity-95">
            <StopCircle className="inline w-4 h-4 mr-2" /> Stop Job
          </button>
        </div>
      </section>

      {/* Now Processing and Alarms & Warnings */}
      <section className="flex flex-col md:flex-row gap-5 mb-8">
        <div className="flex-1 bg-white rounded-xl shadow-md p-6">
          <h4 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <LoaderCircle className="w-4 h-4" /> Now Processing
          </h4>
          <div className="flex items-center gap-6">
            <img src="/image.png" alt="Workpiece" className="w-28 h-28" />
            <div>
              <h5 className="text-base font-semibold">Bend 3 of 7: Flipping Sheet</h5>
              <p className="text-sm text-gray-500 mt-1">Executing 90° bend on workpiece edge</p>
              <div className="flex gap-4 mt-4 flex-wrap">
                {['X', 'Y', 'Z', 'RX', 'RY', 'RZ'].map(axis => (
                  <div key={axis} className="bg-gray-100 p-3 rounded-md text-center w-[100px] shadow-sm">
                    <strong className="block text-sm">{axis} Position</strong>
                    <span className="font-medium">89.1mm</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="flex-1 max-w-sm bg-white rounded-xl shadow-md p-6">
          <h4 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4" /> Alarms & Warnings
          </h4>
          <div className="bg-yellow-100 p-4 rounded-md flex justify-between items-center mb-4 shadow-sm">
            <div className="flex items-center gap-3 text-yellow-800 font-medium text-sm">
              <WarningAmberIcon style={{ color: '#f59e0b' }} />  {/* Yellow-ish warning */}

              <div>
                <strong>W001</strong> Door sensor timeout
              </div>
            </div>
            <button className="bg-yellow-400 px-3 py-1 rounded-md font-semibold shadow-sm">ACK</button>
          </div>
          <p className="text-gray-500 text-sm">No critical alarms active</p>
        </div>
      </section>

      {/* Timeline and Job Log */}
      <section className="flex flex-col md:flex-row gap-5">
        <div className="flex-1 bg-white rounded-xl shadow-md p-6">
          <h4 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <List className="w-4 h-4" /> Cycle Timeline
          </h4>
          <ul className="space-y-3">
            <li className="bg-green-50 text-green-800 p-4 rounded-md shadow-sm flex justify-between items-center">
              <div className="flex items-center gap-2 font-medium">
                <CheckCircle className="w-4 h-4" /> Pick Workpiece
              </div>
              <span className="text-xs text-gray-500">Completed at 14:16:45</span>
            </li>
            <li className="bg-green-50 text-green-800 p-4 rounded-md shadow-sm flex justify-between items-center">
              <div className="flex items-center gap-2 font-medium">
                <CheckCircle className="w-4 h-4" /> Bend 1: 45° Edge
              </div>
              <span className="text-xs text-gray-500">Completed at 14:18:12</span>
            </li>
            <li className="bg-green-50 text-green-800 p-4 rounded-md shadow-sm flex justify-between items-center">
              <div className="flex items-center gap-2 font-medium">
                <CheckCircle className="w-4 h-4" /> Bend 2: 90° Corner
              </div>
              <span className="text-xs text-gray-500">Completed at 14:19:33</span>
            </li>
            <li className="bg-blue-50 text-blue-800 border border-blue-400 p-4 rounded-md shadow-sm flex justify-between items-center">
              <div className="flex items-center gap-2 font-medium">
                <RefreshCw className="w-4 h-4" /> Bend 3: 90° Flip
              </div>
              <span className="text-xs text-gray-500">In Progress - 2:15 elapsed</span>
            </li>
            <li className="bg-gray-100 text-gray-500 p-4 rounded-md shadow-sm flex justify-between items-center">
              <div className="flex items-center gap-2 font-medium">
                <Hourglass className="w-4 h-4" /> Bend 4: Final Edge
              </div>
              <span className="text-xs">Pending</span>
            </li>
          </ul>
        </div>

        <div className="flex-1 max-w-sm bg-white rounded-xl shadow-md p-6">
          <h4 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <FileText className="w-4 h-4" /> Job Log
          </h4>
          <ul className="space-y-3">
            <li className="bg-white p-4 rounded-md shadow-sm flex justify-between items-center">
              <strong>Bend 3 started</strong>
              <span className="text-xs text-gray-500">14:30:15</span>
            </li>
            <li className="bg-white p-4 rounded-md shadow-sm flex justify-between items-center">
              <span className="text-yellow-700 font-semibold flex items-center gap-2">
                <AlertTriangle className="w-4 h-4" /> Warning: Door sensor delay
              </span>
              <span className="text-xs text-gray-500">14:29:45</span>
            </li>
            <li className="bg-white p-4 rounded-md shadow-sm flex justify-between items-center">
              <strong>Bend 2 completed</strong>
              <span className="text-xs text-gray-500">14:19:33</span>
            </li>
            <li className="bg-white p-4 rounded-md shadow-sm flex justify-between items-center">
              <strong>Bend 1 completed</strong>
              <span className="text-xs text-gray-500">14:18:12</span>
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
};

export default ActiveJobMonitor;
