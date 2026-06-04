import { useState, useEffect } from "react";
import { Plus, Pencil, Trash2 } from "lucide-react";
import api from "../services/api";
import CustomerForm from "../components/CustomerForm";

export default function Customers() {
  const [customers, setCustomers] = useState([]);
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editCustomer, setEditCustomer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);

  const showToast = (msg, type) => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const fetchCustomers = async () => {
    try {
      const res = await api.get("/customers");
      setCustomers(res.data);
    } catch (err) {
      showToast("Failed to load customers.", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  const handleSearch = async (e) => {
    const q = e.target.value;
    setSearch(q);
    if (!q) return fetchCustomers();
    try {
      const res = await api.get(`/customers/search?q=${q}`);
      setCustomers(res.data);
    } catch {
      showToast("Search failed.", "error");
    }
  };

  const handleSave = async (form) => {
    try {
      if (editCustomer) {
        await api.put(`/customers/${editCustomer.CustomerID}`, form);
        showToast("Customer updated.", "success");
      } else {
        await api.post("/customers", form);
        showToast("Customer created.", "success");
      }
      setShowModal(false);
      setEditCustomer(null);
      fetchCustomers();
    } catch (err) {
      showToast(err.response?.data?.error || "Operation failed.", "error");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this customer?")) return;
    try {
      await api.delete(`/customers/${id}`);
      showToast("Customer deleted.", "success");
      fetchCustomers();
    } catch {
      showToast("Delete failed.", "error");
    }
  };

  const openEdit = (c) => {
    setEditCustomer(c);
    setShowModal(true);
  };

  const openAdd = () => {
    setEditCustomer(null);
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
        <h2 className="text-2xl font-bold text-gray-800">Customers</h2>
        <div className="flex gap-3">
          <input
            type="text"
            placeholder="Search customers..."
            value={search}
            onChange={handleSearch}
            className="border border-gray-300 rounded-lg px-4 py-2 w-64 focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <button
            onClick={openAdd}
            className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors inline-flex items-center gap-2"
          >
            <Plus size={18} />
            Add Customer
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="text-left px-4 py-3">ID</th>
                <th className="text-left px-4 py-3">Full Name</th>
                <th className="text-left px-4 py-3">National ID</th>
                <th className="text-left px-4 py-3">Phone</th>
                <th className="text-left px-4 py-3">Email</th>
                <th className="text-left px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {customers.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center py-8 text-gray-400">
                    No customers found.
                  </td>
                </tr>
              ) : (
                customers.map((c) => (
                  <tr key={c.CustomerID} className="border-t hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3">{c.CustomerID}</td>
                    <td className="px-4 py-3 font-medium">{c.FullName}</td>
                    <td className="px-4 py-3">{c.NationalID}</td>
                    <td className="px-4 py-3">{c.Phone}</td>
                    <td className="px-4 py-3">{c.Email}</td>
                    <td className="px-4 py-3">
                      <div className="flex gap-3">
                        <button
                          onClick={() => openEdit(c)}
                          className="text-primary hover:text-blue-700"
                          title="Edit"
                        >
                          <Pencil size={16} />
                        </button>
                        <button
                          onClick={() => handleDelete(c.CustomerID)}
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
              {editCustomer ? "Edit Customer" : "Add Customer"}
            </h3>
            <CustomerForm
              customer={editCustomer}
              onSave={handleSave}
              onCancel={() => {
                setShowModal(false);
                setEditCustomer(null);
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
