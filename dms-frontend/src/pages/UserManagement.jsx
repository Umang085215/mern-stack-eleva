import React, { useEffect, useState } from "react";
import { useAuth } from "../auth/AuthContext";
import * as yup from "yup";

const schema = yup.object().shape({
  name: yup.string().required("Name is required"),
  email: yup.string().email("Invalid email").required("Email is required"),
  password: yup.string().min(6, "Password must be atleast 6 characters"),
  roleId: yup.string().required("Select a role"),
});

export default function UserManagement() {
  const { token } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [roles, setRoles] = useState([]);
  const [roleId, setRoleId] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (!token) return;
    fetchRoles();
  }, [token]);

  // const fetchRoles = async () => {
  //   try {
  //     await schema.validate({});
  //     const res = await fetch("http://localhost:5000/api/roles", {
  //       headers: { Authorization: `Bearer ${token}` },
  //     });
  //     const data = await res.json();
  //     setRoles(data);
  //     console.log(data);
  //     if (data[0]) setRoleId(data[0]._id);
  //   } catch (error) {
  //     console.log(error);
  //   }
  // };

  // const createUser = async () => {
  //   try {
  //     const res = await fetch("http://localhost:5000/api/users", {
  //       method: "POST",
  //       headers: {
  //         "Content-Type": "application/json",
  //         Authorization: `Bearer ${token}`,
  //       },
  //       body: JSON.stringify({ name, email, password, roleId }),
  //     });
  //     const data = await res.json();
  //     if (res.ok) {
  //       setName("");
  //       setEmail("");
  //       setPassword("");
  //       setRoleId(roles[0]?._id || "");
  //     } else {
  //       setErrorMsg(data.message || "Error");
  //     }
  //   } catch (error) {
  //     console.log(error);
  //   }
  // };

  const fetchRoles = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/roles", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setRoles(data);
      if (data[0]) setRoleId(data[0]._id);
    } catch (err) {
      console.error("Failed to fetch roles:", err);
      setErrorMsg("Failed to load roles");
    }
  };

  const createUser = async () => {
    setErrors({});
    setErrorMsg("");
    setSuccessMsg("");

    try {
      // Validate inputs
      await schema.validate(
        { name, email, password, roleId },
        { abortEarly: false }
      );

      const res = await fetch("http://localhost:5000/api/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ name, email, password, roleId }),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.message || "Failed to create user");

      // Reset form on success
      setName("");
      setEmail("");
      setPassword("");
      setRoleId(roles[0]?._id || "");
      setSuccessMsg("User created successfully!");
    } catch (err) {
      if (err.inner) {
        // Yup validation errors
        const validationErrors = {};
        err.inner.forEach((e) => (validationErrors[e.path] = e.message));
        setErrors(validationErrors);
      } else {
        setErrorMsg(err.message);
      }
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">
        User Management
      </h2>

      <div className="bg-white dark:bg-gray-800 shadow-md rounded-lg p-6 border border-gray">
        <h3 className="text-lg font-semibold mb-4">Create New User</h3>

        {errorMsg && (
          <div className="mb-4 p-2 bg-red-100 text-center text-red-700 rounded">
            {errorMsg}
          </div>
        )}
        {successMsg && (
          <div className="mb-4 p-2 bg-green-100 text-center text-green-700 rounded">
            {successMsg}
          </div>
        )}

        <div className="grid grid-cols-2 gap-4">
          <div className="col-span-2 md:col-span-1">
            <input
              type="text"
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={`w-full p-3 border border-gray rounded-md focus:outline-none  transition ${
                errors.name
                  ? "border-red-500 focus:ring-red-300"
                  : "border-gray-300 focus:ring-blue-400"
              }`}
            />
            {errors.name && (
              <p className="text-red-500 text-sm mt-1">{errors.name}</p>
            )}
          </div>
          <div className="col-span-2 md:col-span-1">
            <input
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={`w-full p-3 border border-gray rounded-md focus:outline-none  transition ${
                errors.email
                  ? "border-red-500 focus:ring-red-300"
                  : "border-gray-300 focus:ring-blue-400"
              }`}
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">{errors.email}</p>
            )}
          </div>
          <div className="col-span-2 md:col-span-1">
            <input
              placeholder="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={`w-full p-3 border border-gray rounded-md focus:outline-none  transition ${
                errors.email
                  ? "border-red-500 focus:ring-red-300"
                  : "border-gray-300 focus:ring-blue-400"
              }`}
            />
            {errors.password && (
              <p className="text-red-500 text-sm mt-1">{errors.password}</p>
            )}
          </div>
          <div className="col-span-2 md:col-span-1">
            <select
              value={roleId}
              onChange={(e) => setRoleId(e.target.value)}
              className="w-full p-3 border border-gray rounded-md focus:outline-none  transition"
            >
              {roles.map((r) => (
                <option value={r._id} key={r._id}>
                  {r.name}
                </option>
              ))}
            </select>
          </div>

          <button
            onClick={createUser}
            className="w-max col-span-2 bg-primary hover:bg-light_primary text-white font-semibold px-2 py-2 rounded transition"
          >
            Create User
          </button>
        </div>
      </div>
    </div>
  );
}
