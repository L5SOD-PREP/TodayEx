import { useState, useEffect } from "react";
import { Plus, Trash2 } from "lucide-react";
import api from "../services/api";
import ReservationForm from "../components/ReservationForm";

export default function Reservations() {
  const [reservations, setReservations] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editReservation, setEditReservation] = useState(null);
  const [rentalFee, setRentalFee] = useState({});
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);

  const showToast = (msg, type) => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const fetchReservations = async () => {
    try {
      const res = await api.get("/reservations");
      setReservations(res.data);
    } catch {
      showToast("Failed to load reservations.", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReservations();
  }, []);

  const handleSave = async (form) => {
    try {
      await api.post("/reservations", form);
      showToast("Reservation created.", "success");
      setShowModal(false);
      fetchReservations();
    } catch (err) {
      showToast(err.response?.data?.error || "Operation failed.", "error");
    }
  };

  const handleApprove = async (id) => {
    try {
      await api.put(`/reservations/${id}/approve`);
      showToast("Reservation approved.", "success");
      fetchReservations();
    } catch (err) {
      showToast(err.response?.data?.error || "Approve failed.", "error");
    }
  };

  const handleCancel = async (id) => {
    if (!window.confirm("Cancel this reservation?")) return;
    try {
      await api.put(`/reservations/${id}/cancel`);
      showToast("Reservation cancelled.", "success");
      fetchReservations();
    } catch (err) {
      showToast(err.response?.data?.error || "Cancel failed.", "error");
    }
  };

  const handleRent = async (id) => {
    const fee = rentalFee[id];
    if (!fee || fee <= 0) {
      showToast("Enter a valid rental fee.", "error");
      return;
    }
    try {
      await api.put(`/reservations/${id}/rent`, { RentalFee: fee });
      showToast("Vehicle rented.", "success");
      fetchReservations();
    } catch (err) {
      showToast(err.response?.data?.error || "Rent failed.", "error");
    }
  };

  const handleReturn = async (id) => {
    if (!window.confirm("Return this vehicle?")) return;
    try {
      await api.put(`/reservations/${id}/return`);
      showToast("Vehicle returned.", "success");
      fetchReservations();
    } catch (err) {
      showToast(err.response?.data?.error || "Return failed.", "error");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this reservation?")) return;
    try {
      await api.delete(`/reservations/${id}`);
      showToast("Reservation deleted.", "success");
      fetchReservations();
    } catch {
      showToast("Delete failed.", "error");
    }
  };

  const statusBadge = (status) => {
    const map = {
      Pending: "bg-accent text-white",
      Approved: "bg-primary text-white",
      Cancelled: "bg-red-500 text-white",
      Active: "bg-success text-white",
      Completed: "bg-gray-500 text-white",
    };
    return map[status] || "bg-gray-200";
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
        <h2 className="text-2xl font-bold text-gray-800">Reservations</h2>
        <button
          onClick={() => {
            setEditReservation(null);
            setShowModal(true);
          }}
          className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors inline-flex items-center gap-2"
        >
          <Plus size={18} />
          New Reservation
        </button>
      </div>

      <div className="bg-white rounded-xl shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="text-left px-4 py-3">ID</th>
                <th className="text-left px-4 py-3">Customer</th>
                <th className="text-left px-4 py-3">Vehicle</th>
                <th className="text-left px-4 py-3">Start</th>
                <th className="text-left px-4 py-3">End</th>
                <th className="text-left px-4 py-3">Res. Status</th>
                <th className="text-left px-4 py-3">Rent. Status</th>
                <th className="text-left px-4 py-3">Fee</th>
                <th className="text-left px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {reservations.length === 0 ? (
                <tr>
                  <td colSpan="9" className="text-center py-8 text-gray-400">
                    No reservations found.
                  </td>
                </tr>
              ) : (
                reservations.map((r) => (
                  <tr key={r.ReservationID} className="border-t hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3">{r.ReservationID}</td>
                    <td className="px-4 py-3">{r.CustomerID}</td>
                    <td className="px-4 py-3">{r.VehicleID}</td>
                    <td className="px-4 py-3">{r.StartDate?.split("T")[0]}</td>
                    <td className="px-4 py-3">{r.EndDate?.split("T")[0]}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`px-2 py-0.5 rounded-full text-xs font-medium ${statusBadge(
                          r.ReservationStatus
                        )}`}
                      >
                        {r.ReservationStatus}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      {r.RentalStatus ? (
                        <span
                          className={`px-2 py-0.5 rounded-full text-xs font-medium ${statusBadge(
                            r.RentalStatus
                          )}`}
                        >
                          {r.RentalStatus}
                        </span>
                      ) : (
                        <span className="text-gray-400">—</span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      {r.RentalFee ? `$${r.RentalFee}` : "—"}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap gap-2">
                        {r.ReservationStatus === "Pending" && (
                          <>
                            <button
                              onClick={() => handleApprove(r.ReservationID)}
                              className="text-success hover:text-green-700 text-xs font-medium"
                            >
                              Approve
                            </button>
                            <button
                              onClick={() => handleCancel(r.ReservationID)}
                              className="text-red-500 hover:text-red-700 text-xs font-medium"
                            >
                              Cancel
                            </button>
                          </>
                        )}
                        {r.ReservationStatus === "Approved" &&
                          r.RentalStatus !== "Active" && (
                            <div className="flex gap-1 items-center">
                              <input
                                type="number"
                                placeholder="Fee"
                                value={rentalFee[r.ReservationID] || ""}
                                onChange={(e) =>
                                  setRentalFee({
                                    ...rentalFee,
                                    [r.ReservationID]: e.target.value,
                                  })
                                }
                                className="w-16 border border-gray-300 rounded px-1 py-0.5 text-xs"
                              />
                              <button
                                onClick={() => handleRent(r.ReservationID)}
                                className="text-primary hover:text-blue-700 text-xs font-medium"
                              >
                                Rent
                              </button>
                            </div>
                          )}
                        {r.RentalStatus === "Active" && (
                          <button
                            onClick={() => handleReturn(r.ReservationID)}
                            className="text-success hover:text-green-700 text-xs font-medium"
                          >
                            Return
                          </button>
                        )}
                        <button
                          onClick={() => handleDelete(r.ReservationID)}
                          className="text-red-500 hover:text-red-700"
                          title="Delete"
                        >
                          <Trash2 size={14} />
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
              New Reservation
            </h3>
            <ReservationForm
              onSave={handleSave}
              onCancel={() => setShowModal(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
}
