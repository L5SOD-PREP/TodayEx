import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Users, Car, CheckCircle, Bookmark, Key,
  UserPlus, ClipboardList, BarChart3
} from "lucide-react";
import api from "../services/api";
import StatCard from "../components/StatCard";

export default function Dashboard() {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalCustomers: 0,
    totalVehicles: 0,
    availableVehicles: 0,
    reservedVehicles: 0,
    activeRentals: 0,
  });
  const [recentReservations, setRecentReservations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [custRes, vehRes, resvRes] = await Promise.all([
          api.get("/customers"),
          api.get("/vehicles"),
          api.get("/reservations"),
        ]);

        const vehicles = vehRes.data;
        const reservations = resvRes.data;

        setStats({
          totalCustomers: custRes.data.length,
          totalVehicles: vehicles.length,
          availableVehicles: vehicles.filter((v) => v.Status === "Available").length,
          reservedVehicles: vehicles.filter((v) => v.Status === "Reserved").length,
          activeRentals: reservations.filter(
            (r) => r.RentalStatus === "Active"
          ).length,
        });

        setRecentReservations(reservations.slice(-5).reverse());
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const statusBadge = (status) => {
    const map = {
      Pending: "bg-accent text-white",
      Approved: "bg-primary text-white",
      Cancelled: "bg-red-500 text-white",
      Active: "bg-success text-white",
      Completed: "bg-gray-500 text-white",
    };
    return map[status] || "bg-gray-200 text-gray-700";
  };

  const quickActions = [
    { label: "Add Customer", path: "/customers", icon: UserPlus },
    { label: "Add Vehicle", path: "/vehicles", icon: Car },
    { label: "Create Reservation", path: "/reservations", icon: ClipboardList },
    { label: "Generate Report", path: "/reports", icon: BarChart3 },
  ];

  if (loading)
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary"></div>
      </div>
    );

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <StatCard icon={<Users size={24} />} count={stats.totalCustomers} title="Total Customers" color="#2563EB" />
        <StatCard icon={<Car size={24} />} count={stats.totalVehicles} title="Total Vehicles" color="#2563EB" />
        <StatCard icon={<CheckCircle size={24} />} count={stats.availableVehicles} title="Available Vehicles" color="#10B981" />
        <StatCard icon={<Bookmark size={24} />} count={stats.reservedVehicles} title="Reserved Vehicles" color="#F59E0B" />
        <StatCard icon={<Key size={24} />} count={stats.activeRentals} title="Active Rentals" color="#F59E0B" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-xl shadow p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            Recent Reservations
          </h3>
          {recentReservations.length === 0 ? (
            <p className="text-gray-400 text-sm">No reservations yet.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-gray-500 border-b">
                    <th className="pb-2">ID</th>
                    <th className="pb-2">Customer</th>
                    <th className="pb-2">Vehicle</th>
                    <th className="pb-2">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recentReservations.map((r) => (
                    <tr key={r.ReservationID} className="border-b last:border-0">
                      <td className="py-3">{r.ReservationID}</td>
                      <td className="py-3">{r.CustomerID}</td>
                      <td className="py-3">{r.VehicleID}</td>
                      <td className="py-3">
                        <span
                          className={`px-2 py-0.5 rounded-full text-xs font-medium ${statusBadge(
                            r.ReservationStatus
                          )}`}
                        >
                          {r.ReservationStatus}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              Vehicle Status
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Available</span>
                <span className="text-sm font-semibold text-success">
                  {stats.availableVehicles}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Reserved</span>
                <span className="text-sm font-semibold text-accent">
                  {stats.reservedVehicles}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Active Rentals</span>
                <span className="text-sm font-semibold text-accent">
                  {stats.activeRentals}
                </span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              Quick Actions
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {quickActions.map((action) => (
                <button
                  key={action.label}
                  onClick={() => navigate(action.path)}
                  className="flex flex-col items-center gap-2 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <action.icon size={24} className="text-primary" />
                  <span className="text-xs text-gray-600 text-center">
                    {action.label}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
