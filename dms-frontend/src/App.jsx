// import React from "react";
// import { Routes, Route } from "react-router-dom";
// import Login from "./pages/Login";
// import Sidebar from "./components/sidebar/Sidebar";
// import Dashboard from "./pages/Dashboard";
// import RoleManagement from "./pages/RoleManagement";
// import UserManagement from "./pages/UserManagement";
// import ProtectedRoute from "./components/auth/ProtectedRoute";
// import Reports from "./pages/Reports";
// import Orders from "./pages/Orders";
// import SuperDashboard from "./pages/SuperDashboard"; // New import

// function App() {
//   return (
//     <div className="flex min-h-screen">
//       <Sidebar />
//       <div className="flex-1 p-6">
//         <Routes>
//           {/* Public routes */}
//           <Route path="/login" element={<Login />} />
//           <Route path="/" element={<Login />} />
//           <Route path="/unauthorized" element={<div>Access Denied</div>} />

//           {/* Super Admin Dashboard */}
//           <Route
//             path="/admin/super-dashboard"
//             element={
//               <ProtectedRoute allowedRoles={["superadmin"]}>
//                 <SuperDashboard />
//               </ProtectedRoute>
//             }
//           />

//           {/* Admin/User Modules */}
//           <Route
//             path="/dashboard"
//             element={
//               <ProtectedRoute allowedModules={["dashboard"]}>
//                 <Dashboard />
//               </ProtectedRoute>
//             }
//           />
//           <Route
//             path="/admin/reports"
//             element={
//               <ProtectedRoute allowedModules={["reports"]}>
//                 <Reports />
//               </ProtectedRoute>
//             }
//           />
//           <Route
//             path="/admin/orders"
//             element={
//               <ProtectedRoute allowedModules={["orders"]}>
//                 <Orders />
//               </ProtectedRoute>
//             }
//           />
//           <Route
//             path="/admin/roles"
//             element={
//               <ProtectedRoute allowedModules={["roles"]}>
//                 <RoleManagement />
//               </ProtectedRoute>
//             }
//           />
//           <Route
//             path="/admin/users"
//             element={
//               <ProtectedRoute allowedModules={["users"]}>
//                 <UserManagement />
//               </ProtectedRoute>
//             }
//           />
//         </Routes>
//       </div>
//     </div>
//   );
// }

// export default App;

import React from "react";
import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import Dashboard from "./pages/Dashboard";
import RoleManagement from "./pages/RoleManagement";
import UserManagement from "./pages/UserManagement";
import Reports from "./pages/Reports";
import Orders from "./pages/Orders";
import SuperDashboard from "./pages/SuperDashboard";
import AdminLayout from "./layouts/AdminLayout";

function App() {
  return (
    <Routes>
      {/* ---------- Public Routes ---------- */}
      <Route path="/login" element={<Login />} />
      <Route path="/" element={<Login />} />
      <Route path="/unauthorized" element={<div>Access Denied</div>} />

      {/* ---------- Admin Layout Routes ---------- */}
      <Route element={<AdminLayout />}>
        {/* Super Admin Dashboard */}
        <Route
          path="/admin/super-dashboard"
          element={
            <ProtectedRoute allowedRoles={["superadmin"]}>
              <SuperDashboard />
            </ProtectedRoute>
          }
        />

        {/* Other Admin/User Modules */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute allowedModules={["dashboard"]}>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/reports"
          element={
            <ProtectedRoute allowedModules={["reports"]}>
              <Reports />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/orders"
          element={
            <ProtectedRoute allowedModules={["orders"]}>
              <Orders />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/roles"
          element={
            <ProtectedRoute allowedModules={["roles"]}>
              <RoleManagement />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/users"
          element={
            <ProtectedRoute allowedModules={["users"]}>
              <UserManagement />
            </ProtectedRoute>
          }
        />
      </Route>
    </Routes>
  );
}

export default App;
