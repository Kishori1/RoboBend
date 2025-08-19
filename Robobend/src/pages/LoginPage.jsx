import React, { useState } from 'react';



import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function LoginPage({ onLogin }) {
  const [role, setRole] = useState('Operator');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [captchaChecked, setCaptchaChecked] = useState(false);
 


 // ✅ Database-connected Login Function
const handleSubmit = async (e) => {
  e.preventDefault();

  if (username && password && captchaChecked) {
    try {
      const response = await fetch('http://localhost:8000/api/verify-login/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
  username, 
  password, 
  role: role.toLowerCase()   // Fix here ✅
}),

      });

      const data = await response.json();

      if (response.ok) {
        if (data.status === 'Active') {
          toast.success(data.message || 'Login successful');
          localStorage.setItem("operatorName", username);
          if (typeof onLogin === 'function') onLogin();
        } else {
          toast.error('User is inactive. Please contact admin.');
        }
      } else {
        toast.error(data.error || 'Login failed');
      }
    } catch (error) {
      toast.error('Failed to connect to the server.');
    }
  } else {
    toast.error('Please fill all fields and verify CAPTCHA');
  }
};

  
// const handleSubmit = (e) => {
//   e.preventDefault();

//   if (username && password && captchaChecked) {
//     // Simulate successful login (frontend-only)
//     toast.success('Login successful (Simulated)');
//     if (typeof onLogin === 'function') {
//       onLogin();
//     }
//   } else {
//     toast.error('Please fill all fields and verify CAPTCHA');
//   }
// };

  return (
    <div className="min-h-screen w-full bg-blue-700 flex items-center justify-center">
       <ToastContainer position="top-right" autoClose={1500} />
      <div className="w-[90%] max-w-[1200px] h-[90vh] bg-white rounded-2xl overflow-hidden shadow-2xl flex">
        {/* Left Welcome Pane */}
        <div className="relative flex-1 flex flex-col items-center justify-center text-center px-10 bg-gradient-to-br from-blue-500 to-blue-800 text-white">
          {/* Floating Circles */}
          <div className="absolute w-64 h-64 bg-blue-600 opacity-40 rounded-full -left-16 -bottom-16 blur-3xl"></div>
          <div className="absolute w-40 h-40 bg-blue-500 opacity-30 rounded-full -top-10 -right-10 blur-2xl"></div>
          {/* Content */}
          <div className="relative z-10">
            <img src="/welcome_robot.png" alt="Robot" className="w-13 mx-20 mb-6" />
            <h1 className="text-4xl font-extrabold mb-2">WELCOME</h1>
            <h3 className="text-lg mb-4">RobotController</h3>
            <p className="text-sm leading-relaxed">
              Robotic metal sheet bending automates precision bending processes using advanced robotic arms, ensuring consistent, high-quality results for complex shapes.
            </p>
          </div>
        </div>

        {/* Right Login Pane */}
        <div className="flex-1 flex flex-col justify-center px-10">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900">RobotController</h2>
            <p className="text-gray-500 mt-2">Sign in to Robot Controller</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Role Selector */}
            <div className="flex justify-between space-x-4">
              <button
                type="button"
                className={`flex items-center justify-center w-1/2 py-2 rounded-md border font-medium ${
                  role === 'Operator'
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-gray-100 border-gray-300'
                }`}
                onClick={() => setRole('Operator')}
              >
                <img src="/operator.png" alt="Operator Icon" className="w-5 mr-2" />
                Operator
              </button>
              <button
                type="button"
                className={`flex items-center justify-center w-1/2 py-2 rounded-md border font-medium ${
                  role === 'Admin'
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-gray-100 border-gray-300'
                }`}
                onClick={() => setRole('Admin')}
              >
                <img src="/admin.png" alt="Admin Icon" className="w-5 mr-2" />
                Admin
              </button>
            </div>

            {/* Username */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Username</label>
              <input
                type="text"
                className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>

            {/* Password */}
            <div>
  <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
  <input
    type="password"
    className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
    placeholder="Enter password"
    value={password}
    onChange={(e) => setPassword(e.target.value)}
    required
  />
</div>
            {/* Options */}
            <div className="flex justify-between items-center text-sm">
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  className="form-checkbox"
                  checked={rememberMe}
                  onChange={() => setRememberMe(!rememberMe)}
                />
                <span>Remember me</span>
              </label>
              <a href="#" className="text-blue-600 hover:underline">
                Forgot Password?
              </a>
            </div>

            {/* Captcha */}
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={captchaChecked}
                onChange={() => setCaptchaChecked(!captchaChecked)}
                className="form-checkbox"
              />
              <span className="text-sm">I'm not a robot</span>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-3 bg-blue-600 text-white rounded-md font-semibold hover:bg-blue-700 transition"
            >
              ➜ Sign In
            </button>
          </form>

          <div className="mt-8 text-center text-xs text-gray-500">
            <p>
              v2.1.3 ·{' '}
              <a href="#" className="text-blue-600 hover:underline">
                Need help?
              </a>
            </p>
            <p>© 2024 Industrial Robotics Corp. All rights reserved.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
