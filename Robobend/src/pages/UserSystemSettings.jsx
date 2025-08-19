import React from "react";
import { User, PenSquare, Trash } from "lucide-react";
import  { useEffect, useState } from "react";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';


const UserSystemSettings = () => {
  const [users, setUsers] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [newUser, setNewUser] = useState({
    first_name: "",
    last_name: "",
    email: "",
    role: "",
    username: "",
    password: "",
    phone: "",
    age: "",
    status: "Active",
  });

  


  const fetchUsers = async () => {
    const res = await fetch('http://localhost:8000/api/users/');
    const data = await res.json();
    setUsers(data);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleAddUser = async (e) => {
    e.preventDefault();
    const res = await fetch('http://localhost:8000/api/users/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newUser),
    });
    if (res.ok) {
      fetchUsers();
       fetchLogs();
      setShowModal(false);
      setNewUser({
        first_name: "",
        last_name: "",
        email: "",
        role: "",
        username: "",
        password: "",
        phone: "",
        age: "",
        status: "Active",
      });
       toast.success('User added successfully!');
  } else {
    toast.error('Failed to add user.');
  }
};
    
  // Inside UserSystemSettings component
const [editingUser, setEditingUser] = useState(null);
const [editForm, setEditForm] = useState({
  first_name: "",
  last_name: "",
  email: "",
  role: "",
  username: "",
  password: "",
  phone: "",
  age: "",
  status: "",
});


const [logs, setLogs] = useState([]);

const fetchLogs = async () => {
  try {
    const res = await fetch('http://localhost:8000/api/logs/');
    const data = await res.json();
    setLogs(data);
  } catch (err) {
    console.error("Failed to load logs:", err);
  }
};


useEffect(() => {
  fetchUsers();
  fetchLogs();
}, []);



const handleEditUser = async (user) => {
  const updatedUser = prompt("Enter new username and password separated by comma (e.g., newuser,newpass)", `${user.username},${user.password}`);
  if (!updatedUser) return;
  const [username, password] = updatedUser.split(",");
  
  const res = await fetch(`http://localhost:8000/api/users/${user.id}/`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...user, username, password }),
  });
  if (res.ok) {
    fetchUsers();
    fetchLogs();
      toast.success('User updated successfully!');
  } else {
    toast.error('Failed to update user.');
  }
  
};

const handleDeleteUser = async (id) => {
  if (window.confirm("Are you sure you want to delete this user?")) {
    const res = await fetch(`http://localhost:8000/api/users/${id}/`, {
      method: "DELETE",
    });
    if (res.ok) {
      fetchUsers();
      fetchLogs(); 
       toast.success('User deleted successfully!');
  }
  else {
    toast.error('Failed to delete user.');
  }
  }

};


  return (
    <div className="p-6 md:px-[70px] bg-slate-50 text-slate-800 overflow-y-auto">
      <ToastContainer position="top-right" autoClose={2500} />
      {/* Navbar */}
      <div className="bg-white p-4 rounded-xl shadow-sm border mb-6 flex flex-col items-start">
        <div className="w-full flex justify-between items-center mb-1">
          <h2 className="text-[22px] font-bold">User & System Settings</h2>
          <div className="flex items-center gap-3">
            <span className="font-medium text-slate-700">Admin Panel</span>
            <div className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center border text-gray-500">
              <User className="w-5 h-5" />
            </div>
          </div>
        </div>
        {/* <div className="text-sm text-slate-500">Home &gt; Settings</div> */}
      </div>

      {/* Row 1: User Management + System Preferences */}
      <div className="flex flex-col md:flex-row gap-5 mb-5">
        {/* User Management */}
        <div className="flex-1 bg-white rounded-xl p-6 border shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold">User Account Management</h3>
          <button
            onClick={() => setShowModal(true)}
            className="px-3 py-2 bg-blue-500 text-white rounded-md font-medium hover:bg-blue-600 transition"
          >
            Add User
          </button>
        </div>

        <div>
          {users.map((user, index) => (
            <div
              key={index}
              className="flex justify-between items-center p-2 rounded-md bg-slate-100 border border-slate-200 mb-2"
            >
              <div>
                <div>{user.first_name} {user.last_name}</div>
                <div className="text-slate-500 text-sm">{user.role}</div>
              </div>
              <div className="flex items-center">
                <span
                  className={`text-xs font-medium px-2 py-1 rounded-md mr-3 ${
                    user.status === "Active"
                      ? "bg-emerald-100 text-emerald-800"
                      : "bg-yellow-100 text-amber-800"
                  }`}
                >
                  {user.status}
                </span>
                <div className="flex items-center gap-3">
                  {/* <button><PenSquare className="text-yellow-500" /></button>
                  <button><Trash className="text-red-500" /></button> */}

                  <button
  onClick={() => {
    setEditingUser(user);
    setEditForm({ ...user });
  }}
>
  <PenSquare className="text-yellow-500" />
</button>

  <button onClick={() => handleDeleteUser(user.id)}>
    <Trash className="text-red-500" />
  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>


   {editingUser && (
  <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50">
    <form
      className="bg-white p-6 rounded-xl shadow-md w-[400px] space-y-3"
      onSubmit={async (e) => {
        e.preventDefault();
        const res = await fetch(`http://localhost:8000/api/users/${editingUser.id}/`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(editForm),
        });
        if (res.ok) {
          fetchUsers(); // Refresh the list
          fetchLogs(); 
          setEditingUser(null); // Close modal
          toast.success("User updated successfully!");
        } else {
          toast.error("Failed to update user.");
        }
      }}
    >
      <h2 className="text-lg font-bold text-yellow-600 mb-2">Edit User</h2>

      {[
        { label: "First Name", name: "first_name" },
        { label: "Last Name", name: "last_name" },
        { label: "Email", name: "email", type: "email" },
        { label: "Role", name: "role", type: "select", options: ["Admin", "Operator"] },
        { label: "Username", name: "username" },
        { label: "Password", name: "password", type: "password" },
        { label: "Phone", name: "phone" },
        { label: "Age", name: "age", type: "number" },
        { label: "Status", name: "status", type: "select", options: ["Active", "Inactive"] },
      ].map((field, idx) => {
        if (field.type === "select") {
          return (
            <div key={idx}>
              <label className="block text-sm font-medium text-gray-700 mb-1">{field.label}</label>
              <select
                className="w-full border p-2 rounded text-gray-700"
                value={editForm[field.name]}
                onChange={(e) => setEditForm({ ...editForm, [field.name]: e.target.value })}
                required
              >
                <option value="" disabled>{`Select ${field.label}`}</option>
                {field.options.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt.charAt(0).toUpperCase() + opt.slice(1)}
                  </option>
                ))}
              </select>
            </div>
          );
        } else {
          return (
            <div key={idx}>
              <label className="block text-sm font-medium text-gray-700 mb-1">{field.label}</label>
              <input
                type={field.type || "text"}
                className="w-full border p-2 rounded text-sm"
                value={editForm[field.name]}
                onChange={(e) => setEditForm({ ...editForm, [field.name]: e.target.value })}
                required
              />
            </div>
          );
        }
      })}

      <div className="flex justify-end gap-2 pt-2">
        <button
          type="button"
          onClick={() => setEditingUser(null)}
          className="px-4 py-2 bg-gray-200 rounded"
        >
          Cancel
        </button>
        <button type="submit" className="px-4 py-2 bg-blue-500 text-white rounded">
          Save
        </button>
      </div>
    </form>
  </div>
)}


      {/* Modal for Add User */}
     {showModal && (
  <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
    <form
      className="bg-white p-6 rounded-md w-[400px] space-y-3"
      onSubmit={handleAddUser}
    >
      <h2 className="text-lg font-bold mb-2">Add New User</h2>
      {[
        { label: "First Name", name: "first_name" },
        { label: "Last Name", name: "last_name" },
        { label: "Email", name: "email", type: "email" },
        { label: "Role", name: "role", type: "select", options: ["Admin", "Operator"] },
        { label: "Username", name: "username" },
        { label: "Password", name: "password", type: "password" },
        { label: "Phone", name: "phone" },
        { label: "Age", name: "age", type: "number" },
        { label: "Status", name: "status", type: "select", options: ["active", "inactive"] },
      ].map((field, idx) => {
        if (field.type === "select") {
          return (
            <select
  key={idx}
  name={field.name}
  className="w-full border p-2 rounded text-gray-500"
  value={newUser[field.name]}
  onChange={(e) =>
    setNewUser({ ...newUser, [field.name]: e.target.value })
  }
  required
>
  <option value="" disabled hidden>{`Select ${field.label}`}</option>
  {field.options.map((opt) => (
    <option key={opt} value={opt} className="text-gray-800">
      {opt.charAt(0).toUpperCase() + opt.slice(1)}
    </option>
  ))}
</select>

          );
        } else {
          return (
            <input
              key={idx}
              type={field.type || "text"}
              className="w-full border p-2 rounded"
              placeholder={field.label}
              name={field.name}
              value={newUser[field.name]}
              onChange={(e) =>
                setNewUser({ ...newUser, [field.name]: e.target.value })
              }
              required
            />
          );
        }
      })}

      <div className="flex justify-between pt-2">
        <button
          type="submit"
          className="px-4 py-2 bg-blue-500 text-white rounded"
        >
          Save
        </button>
        <button
          type="button"
          onClick={() => setShowModal(false)}
          className="px-4 py-2 bg-gray-300 rounded"
        >
          Cancel
        </button>
      </div>
    </form>
  </div>
)}


        {/* System Preferences */}
        <div className="flex-1 bg-white rounded-xl p-6 border shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition">
          <h3 className="text-lg font-semibold mb-4">System Preferences</h3>

          <div className="flex justify-between items-center gap-4 mb-4">
            <label className="w-[100px] font-medium">Language</label>
            <select className="flex-1 px-4 py-2 rounded-md border text-sm">
              <option>English</option>
              <option>Spanish</option>
            </select>
          </div>

          <div className="flex justify-between items-center gap-4 mb-4">
            <label className="w-[100px] font-medium">Units</label>
            <select className="flex-1 px-4 py-2 rounded-md border text-sm">
              <option>Metric (mm)</option>
              <option>Imperial (inch)</option>
            </select>
          </div>

          <div className="flex justify-between items-center mb-4">
            <div className="flex flex-col">
              <label className="font-medium">Dark Theme</label>
              <span className="text-xs text-slate-500">Enable dark mode interface</span>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" defaultChecked className="sr-only peer" />
              <div className="w-11 h-6 bg-gray-300 rounded-full peer peer-checked:bg-blue-600 transition-all"></div>
              <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-transform peer-checked:translate-x-5"></div>
            </label>
          </div>

          <div className="flex justify-between items-center">
            <div className="flex flex-col">
              <label className="font-medium">Auto-save Settings</label>
              <span className="text-xs text-slate-500">Automatically save configuration changes</span>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" />
              <div className="w-11 h-6 bg-gray-300 rounded-full peer peer-checked:bg-blue-600 transition-all"></div>
              <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-transform peer-checked:translate-x-5"></div>
            </label>
          </div>
        </div>
      </div>

      {/* Row 2: Safety Settings + Logs */}
<div className="flex flex-col md:flex-row gap-5 mb-5">
  {/* Safety Config */}
  <div className="flex-1 bg-white rounded-xl p-6 border shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition h-[520px] flex flex-col">
    <h3 className="text-lg font-semibold mb-4">Safety & Limits Configuration</h3>
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
      {[
        { label: "Max Speed (mm/s)", value: 1500 },
        { label: "Min Speed (mm/s)", value: 10 },
        { label: "X-Axis Limit (mm)", value: 2000 },
        { label: "Y-Axis Limit (mm)", value: 1500 },
        { label: "Z-Axis Limit (mm)", value: 800 },
      ].map((item, i) => (
        <div key={i} className="flex flex-col">
          <label>{item.label}</label>
          <input
            type="number"
            defaultValue={item.value}
            className="mt-1 px-3 py-2 border rounded-md text-sm"
          />
        </div>
      ))}
    </div>

    <h4 className="text-base font-medium mb-3">Permission Settings</h4>
    <div className="flex flex-col gap-4">
      {[
        { label: "Run Jobs", options: ["Admin + Operator", "Admin Only"] },
        { label: "Edit Recipes", options: ["Admin Only", "All Users"] },
        { label: "Manual Jog", options: ["Admin + Technician", "Admin Only"] },
      ].map((perm, i) => (
        <div key={i} className="flex justify-between items-center gap-3">
          <label className="flex-1">{perm.label}</label>
          <select className="flex-1 px-4 py-2 border rounded-md text-sm">
            {perm.options.map((opt, idx) => (
              <option key={idx}>{opt}</option>
            ))}
          </select>
        </div>
      ))}
    </div>
  </div>

  {/* Logs */}
  <div className="flex-1 bg-white rounded-xl border shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition h-[520px] flex flex-col">
    {/* Fixed Heading */}
    <div className="p-6 pb-2 border-b">
      <h3 className="text-lg font-semibold">Audit & Activity Logs</h3>
    </div>

    {/* Scrollable Log Body */}
    <div className="flex-1 overflow-y-auto px-6 py-4 scrollbar-thin scrollbar-thumb-transparent hover:scrollbar-thumb-gray-400">
      {logs.map((log, i) => (
        <div
          key={i}
          className={`p-3 border-l-4 rounded-md mb-3 ${
            log.action === "created"
              ? "border-l-green-500 bg-green-50"
              : log.action === "updated"
              ? "border-l-blue-500 bg-blue-50"
              : "border-l-red-500 bg-red-50"
          }`}
        >
          <p>{log.description}</p>
          <p className="text-sm text-slate-500">
            {new Date(log.date_created).toLocaleString()}
          </p>
        </div>
      ))}
    </div>
  </div>
</div>


      {/* Footer Buttons */}
      {/* <div className="flex justify-end gap-3 mt-6">
        <button className="px-4 py-2 bg-blue-500 text-white rounded-md font-medium hover:bg-blue-600 transition">
          Save Changes
        </button>
        <button className="px-4 py-2 bg-blue-500 text-white rounded-md font-medium hover:bg-blue-600 transition">
          Cancel
        </button>
      </div> */}
    </div>
  );
};

export default UserSystemSettings;
