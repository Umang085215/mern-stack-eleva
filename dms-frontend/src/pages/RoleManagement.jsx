// import React, { useState, useEffect } from "react";
// import { useAuth } from "../auth/AuthContext";

// const ALL_MODULES = [
//   "dashboard",
//   "users",
//   "roles",
//   "settings",
//   "reports",
//   "orders",
// ];

// const RoleManagement = () => {
//   const [name, setName] = useState("");
//   const [modules, setModules] = useState([]);
//   const [roles, setRoles] = useState([]);
//   const { token } = useAuth();

//   useEffect(() => {
//     if (!token) return;
//     fetchRoles();
//   }, [token]);

//   const fetchRoles = async () => {
//     const res = await fetch("http://localhost:5000/api/roles", {
//       headers: { Authorization: `Bearer ${token}` },
//     });
//     const data = await res.json();
//     setRoles(data);
//   };

//   const toggle = (m) =>
//     setModules((prev) =>
//       prev.includes(m) ? prev.filter((x) => x !== m) : [...prev, m]
//     );

//   const createRole = async () => {
//     await fetch("http://localhost:5000/api/roles", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//         Authorization: `Bearer ${token}`,
//       },
//       body: JSON.stringify({ name, modules }),
//     });
//     setName("");
//     setModules([]);
//     fetchRoles();
//   };

//   return (
//     <div className="p-6">
//       <h2 className="text-xl font-bold mb-4">Roles</h2>
//       <div className="mb-6">
//         <input
//           value={name}
//           onChange={(e) => setName(e.target.value)}
//           placeholder="Role name"
//           className="border p-2 mr-2"
//         />
//         <button
//           onClick={createRole}
//           className="bg-blue-600 text-white p-2 rounded"
//         >
//           Create
//         </button>
//       </div>

//       <div className="mb-4">
//         {ALL_MODULES.map((m) => (
//           <label key={m} className="mr-3">
//             <input
//               type="checkbox"
//               checked={modules.includes(m)}
//               onChange={() => toggle(m)}
//             />{" "}
//             {m}
//           </label>
//         ))}
//       </div>

//       <div>
//         <h3 className="font-semibold">Existing Roles</h3>
//         <ul>
//           {roles.map((r) => (
//             <li key={r._id}>
//               {r.name} — modules: {r.modules.join(", ")}
//             </li>
//           ))}
//         </ul>
//       </div>
//     </div>
//   );
// };

// export default RoleManagement;

import React, { useState, useEffect } from "react";
import { useAuth } from "../auth/AuthContext";

const ALL_MODULES = [
  "dashboard",
  "users",
  "roles",
  "settings",
  "reports",
  "orders",
];

const RoleManagement = () => {
  const [name, setName] = useState("");
  const [modules, setModules] = useState([]);
  const [roles, setRoles] = useState([]);
  const { token } = useAuth();

  useEffect(() => {
    if (!token) return;
    fetchRoles();
  }, [token]);

  const fetchRoles = async () => {
    const res = await fetch("http://localhost:5000/api/roles", {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    setRoles(data);
  };

  const toggle = (m) =>
    setModules((prev) =>
      prev.includes(m) ? prev.filter((x) => x !== m) : [...prev, m]
    );

  const createRole = async () => {
    if (!name) return alert("Role name is required");
    await fetch("http://localhost:5000/api/roles", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ name, modules }),
    });
    setName("");
    setModules([]);
    fetchRoles();
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Role Management</h2>

      {/* Create Role Card */}
      <div className="bg-white dark:bg-gray-800 shadow-md border border-gray rounded-lg p-6 mb-8">
        <h3 className="text-lg font-semibold mb-4">Create New Role</h3>
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-4">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Role name"
            className="border border-gray dark:border-gray-600 p-2 rounded w-full sm:w-1/2 focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <button
            onClick={createRole}
            className="bg-primary hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded transition"
          >
            Create
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {ALL_MODULES.map((m) => (
            <label
              key={m}
              className={`flex items-center gap-2 p-2 border border-gray rounded cursor-pointer transition
                ${
                  modules.includes(m)
                    ? "bg-primary/20 border-primary"
                    : "border-gray-300 dark:border-gray-600"
                }
              `}
            >
              <input
                type="checkbox"
                className="accent-primary"
                checked={modules.includes(m)}
                onChange={() => toggle(m)}
              />
              <span className="capitalize">{m}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Existing Roles */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Existing Roles</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {roles.map((r) => (
            <div
              key={r._id}
              className="bg-white dark:bg-gray-800 p-4 border border-gray rounded-lg shadow hover:shadow-lg transition"
            >
              <div className="font-semibold text-gray-800 dark:text-gray-100 mb-2">
                {r.name}
              </div>
              <div className="flex flex-wrap gap-2">
                {r.modules.map((mod) => (
                  <span
                    key={mod}
                    className="bg-light_primary text-white dark:bg-blue-900 dark:text-blue-200 text-sm px-2 py-1 rounded-md"
                  >
                    {mod}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RoleManagement;
