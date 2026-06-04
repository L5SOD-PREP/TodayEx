import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import DashboardLayout from "./layouts/DashboardLayout";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Customers from "./pages/Customers";
import Vehicles from "./pages/Vehicles";
import Reservations from "./pages/Reservations";
import Reports from "./pages/Reports";
import Users from "./pages/Users";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Dashboard />} />
        </Route>
        <Route path="/customers" element={<DashboardLayout />}>
          <Route index element={<Customers />} />
        </Route>
        <Route path="/vehicles" element={<DashboardLayout />}>
          <Route index element={<Vehicles />} />
        </Route>
        <Route path="/reservations" element={<DashboardLayout />}>
          <Route index element={<Reservations />} />
        </Route>
        <Route path="/reports" element={<DashboardLayout />}>
          <Route index element={<Reports />} />
        </Route>
        <Route path="/users" element={<DashboardLayout />}>
          <Route index element={<Users />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
