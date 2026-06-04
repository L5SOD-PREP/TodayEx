import { useState, useEffect } from "react";
import { Plus, Pencil, Trash2 } from "lucide-react";
import api from "../services/api";
import VehicleForm from "../components/VehicleForm";

export default function Vehicles() {
  const [vehicles, setVehicles] = useState([]);
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editVehicle, setEditVehicle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);

  const showToast = (msg, type) => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const fetchVehicles = async () => {
    try {
      const res = await api.get("/vehicles");
      setVehicles(res.data);
    } catch {
      showToast("Failed to load vehicles.", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVehicles();
  }, []);

  const handleSearch = async (e) => {
    const q = e.target.value;
    setSearch(q);
    if (!q) return fetchVehicles();
    try {
      const res = await api.get(`/vehicles/search?q=${q}`);
      setVehicles(res.data);
    } catch {
      showToast("Search failed.", "error");
    }
  };

  const handleSave = async (form) => {
    try {
      if (editVehicle) {
        await api.put(`/vehicles/${editVehicle.VehicleID}`, form);
        showToast("Vehicle updated.", "success");
      } else {
        await api.post("/vehicles", form);
        showToast("Vehicle created.", "success");
      }
      setShowModal(false);
      setEditVehicle(null);
      fetchVehicles();
    } catch (err) {
      showToast(err.response?.data?.error || "Operation failed.", "error");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this vehicle?")) return;
    try {
      await api.delete(`/vehicles/${id}`);
      showToast("Vehicle deleted.", "success");
      fetchVehicles();
    } catch {
      showToast("Delete failed.", "error");
    }
  };

  const statusBadge = (status) => {
    const map = {
      Available: "bg-success text-white",
      Reserved: "bg-accent text-white",
      Rented: "bg-red-500 text-white",
      Maintenance: "bg-gray-400 text-white",
    };
    return map[status] || "bg-gray-200";
  };

  const openEdit = (v) => {
    setEditVehicle(v);
    setShowModal(true);
  };

  if (loading)
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary"></div>
      </div>
    );

  return (
    <div>
      {toast && (
        <div
          className={`fixed top-4 right-4 px-4 py-3 rounded-lg shadow-lg text-white z-50 ${
            toast.type === "success" ? "bg-success" : "bg-red-500"
          }`}
        >
          {toast.msg}
        </div>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Vehicles</h2>
        <div className="flex gap-3">
          <input
            type="text"
            placeholder="Search vehicles..."
            value={search}
            onChange={handleSearch}
            className="border border-gray-300 rounded-lg px-4 py-2 w-64 focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <button
            onClick={() => {
              setEditVehicle(null);
              setShowModal(true);
            }}
            className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors inline-flex items-center gap-2"
          >
            <Plus size={18} />
            Add Vehicle
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="text-left px-4 py-3">Plate</th>
                <th className="text-left px-4 py-3">Brand</th>
                <th className="text-left px-4 py-3">Model</th>
                <th className="text-left px-4 py-3">Year</th>
                <th className="text-left px-4 py-3">Type</th>
                <th className="text-left px-4 py-3">Status</th>
                <th className="text-left px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {vehicles.length === 0 ? (
                <tr>
                  <td colSpan="7" className="text-center py-8 text-gray-400">
                    No vehicles found.
                  </td>
                </tr>
              ) : (
                vehicles.map((v) => (
                  <tr key={v.VehicleID} className="border-t hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3 font-medium">{v.PlateNumber}</td>
                    <td className="px-4 py-3">{v.Brand}</td>
                    <td className="px-4 py-3">{v.Model}</td>
                    <td className="px-4 py-3">{v.Year}</td>
                    <td className="px-4 py-3">{v.VehicleType}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`px-2 py-0.5 rounded-full text-xs font-medium ${statusBadge(
                          v.Status
                        )}`}
                      >
                        {v.Status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-3">
                        <button
                          onClick={() => openEdit(v)}
                          className="text-primary hover:text-blue-700"
                          title="Edit"
                        >
                          <Pencil size={16} />
                        </button>
                        <button
                          onClick={() => handleDelete(v.VehicleID)}
                          className="text-red-500 hover:text-red-700"
                          title="Delete"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-lg w-full max-w-md p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4">
              {editVehicle ? "Edit Vehicle" : "Add Vehicle"}
            </h3>
            <VehicleForm
              vehicle={editVehicle}
              onSave={handleSave}
              onCancel={() => {
                setShowModal(false);
                setEditVehicle(null);
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
