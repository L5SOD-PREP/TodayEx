import { useState, useEffect } from "react";
import api from "../services/api";

export default function ReservationForm({ reservation, onSave, onCancel }) {
  const [form, setForm] = useState({
    CustomerID: "",
    VehicleID: "",
    StartDate: "",
    EndDate: "",
  });
  const [customers, setCustomers] = useState([]);
  const [vehicles, setVehicles] = useState([]);

  useEffect(() => {
    api.get("/customers").then((res) => setCustomers(res.data));
    api.get("/vehicles").then((res) => setVehicles(res.data));
  }, []);

  useEffect(() => {
    if (reservation)
      setForm({
        CustomerID: reservation.CustomerID,
        VehicleID: reservation.VehicleID,
        StartDate: reservation.StartDate?.split("T")[0],
        EndDate: reservation.EndDate?.split("T")[0],
      });
  }, [reservation]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(form);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Customer
        </label>
        <select
          name="CustomerID"
          value={form.CustomerID}
          onChange={handleChange}
          required
          className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
        >
          <option value="">Select Customer</option>
          {customers.map((c) => (
            <option key={c.CustomerID} value={c.CustomerID}>
              {c.FullName}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Vehicle
        </label>
        <select
          name="VehicleID"
          value={form.VehicleID}
          onChange={handleChange}
          required
          className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
        >
          <option value="">Select Vehicle</option>
          {vehicles
            .filter((v) => v.Status === "Available")
            .map((v) => (
              <option key={v.VehicleID} value={v.VehicleID}>
                {v.PlateNumber} - {v.Brand} {v.Model}
              </option>
            ))}
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Start Date
        </label>
        <input
          type="date"
          name="StartDate"
          value={form.StartDate}
          onChange={handleChange}
          required
          className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          End Date
        </label>
        <input
          type="date"
          name="EndDate"
          value={form.EndDate}
          onChange={handleChange}
          required
          className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
        />
      </div>
      <div className="flex gap-3 justify-end pt-2">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          {reservation ? "Update" : "Save"}
        </button>
      </div>
    </form>
  );
}
