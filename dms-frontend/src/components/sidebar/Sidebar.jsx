import React from "react";
import { Menu } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../../auth/AuthContext";

export default function Sidebar({ isOpen, toggleSidebar }) {
  const { modules, role, logout } = useAuth();
  const location = useLocation();

  const dashboardPath =
    role === "superadmin" ? "/admin/super-dashboard" : "/dashboard";

  const navItems = [
    { module: "dashboard", path: dashboardPath, label: "Dashboard" },
    { module: "users", path: "/admin/users", label: "Users" },
    { module: "roles", path: "/admin/roles", label: "Roles" },
    { module: "reports", path: "/admin/reports", label: "Reports" },
    { module: "orders", path: "/admin/orders", label: "Orders" },
  ];

  return (
    <aside
      className={`fixed top-0 left-0 h-screen bg-white border-r border-gray shadow-sm z-50 transition-all duration-300
      ${isOpen ? "w-64" : "w-20"}`}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-4 border-b border-gray">
        <span className="p-1 font-bold text-gray-800 truncate">{role}</span>
        {/* <button
          onClick={toggleSidebar}
          className="p-1.5 rounded-md hover:bg-gray-100"
        >
          {isOpen ? <Menu size={20} /> : <Menu size={20} />}
        </button> */}
      </div>

      {/* Navigation */}
      <ul className=" space-y-2">
        {navItems.map(
          (item) =>
            modules.includes(item.module) && (
              <li key={item.module}>
                <Link
                  to={item.path}
                  className={`block px-4 py-2  transition ${
                    location.pathname === item.path
                      ? "bg-blue-500 text-white"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  {isOpen ? item.label : item.label.charAt(0)}
                </Link>
              </li>
            )
        )}
      </ul>

      {/* Logout */}
      <div className="absolute bottom-6 w-full px-4">
        <button
          onClick={logout}
          className="w-full text-left px-4 py-2 rounded-md text-red-600 hover:bg-red-50"
        >
          {isOpen ? "Logout" : "⎋"}
        </button>
      </div>
    </aside>
  );
}
