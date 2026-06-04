import { useState, useEffect, useRef } from "react";
import { Printer, Download } from "lucide-react";
import { jsPDF } from "jspdf";
import "jspdf-autotable";
import api from "../services/api";

export default function Reports() {
  const [reports, setReports] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const reportRef = useRef(null);

  useEffect(() => {
    const fetchReports = async () => {
      try {
        const res = await api.get("/reports/customer-rental-report");
        setReports(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchReports();
  }, []);

  const filtered = reports.filter(
    (r) =>
      r.CustomerName?.toLowerCase().includes(search.toLowerCase()) ||
      r.PlateNumber?.toLowerCase().includes(search.toLowerCase()) ||
      r.Brand?.toLowerCase().includes(search.toLowerCase())
  );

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

  const handlePrint = () => window.print();

  const handleExportPDF = () => {
    const doc = new jsPDF({ orientation: "landscape", unit: "mm", format: "a4" });
    doc.setFontSize(16);
    doc.text("Customer Vehicle Reservation-Rental Report", 14, 20);
    doc.setFontSize(10);
    doc.text(`Generated: ${new Date().toLocaleDateString()}`, 14, 27);

    const rows = filtered.map((r) => [
      r.CustomerName || "",
      r.NationalID || "",
      r.CustomerPhone || "",
      r.PlateNumber || "",
      r.Brand || "",
      r.Model || "",
      r.Year || "",
      r.VehicleType || "",
      r.ReservationDate ? r.ReservationDate.split("T")[0] : "",
      r.StartDate ? r.StartDate.split("T")[0] : "",
      r.EndDate ? r.EndDate.split("T")[0] : "",
      r.ReservationStatus || "",
      r.RentalDate ? r.RentalDate.split("T")[0] : "",
      r.ReturnDate ? r.ReturnDate.split("T")[0] : "",
      r.RentalFee ? `$${r.RentalFee}` : "",
      r.RentalStatus || "",
    ]);

    doc.autoTable({
      startY: 32,
      head: [
        ["Name", "National ID", "Phone", "Plate", "Brand", "Model", "Year", "Type",
         "Res. Date", "Start", "End", "Res. Status", "Rent. Date", "Return", "Fee", "Rent. Status"],
      ],
      body: rows,
      styles: { fontSize: 7, cellPadding: 1.5 },
      headStyles: { fillColor: [37, 99, 235], fontSize: 7 },
      margin: { top: 32 },
    });

    doc.save("VRS_Report.pdf");
  };

  const handleExportExcel = async () => {
    const { writeFile, utils } = await import("xlsx");
    const XLSX = await import("xlsx");
    const wsData = [
      ["Customer Information", "", "", "Vehicle Information", "", "", "", "", "Reservation Information", "", "", "", "Rental Information", "", "", ""],
      ["Name", "National ID", "Phone", "Plate", "Brand", "Model", "Year", "Type",
       "Res. Date", "Start", "End", "Res. Status", "Rent. Date", "Return", "Fee", "Rent. Status"],
      ...filtered.map((r) => [
        r.CustomerName, r.NationalID, r.CustomerPhone, r.PlateNumber, r.Brand, r.Model,
        r.Year, r.VehicleType,
        r.ReservationDate ? r.ReservationDate.split("T")[0] : "",
        r.StartDate ? r.StartDate.split("T")[0] : "",
        r.EndDate ? r.EndDate.split("T")[0] : "",
        r.ReservationStatus,
        r.RentalDate ? r.RentalDate.split("T")[0] : "",
        r.ReturnDate ? r.ReturnDate.split("T")[0] : "",
        r.RentalFee ? `$${r.RentalFee}` : "",
        r.RentalStatus,
      ]),
    ];
    const wb = XLSX.utils.book_new();
    const ws = XLSX.utils.aoa_to_sheet(wsData);
    XLSX.utils.book_append_sheet(wb, ws, "Report");
    XLSX.writeFile(wb, "VRS_Report.xlsx");
  };

  if (loading)
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary"></div>
      </div>
    );

  return (
    <div>
      <div className="no-print flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <h2 className="text-2xl font-bold text-gray-800">
          Customer Vehicle Reservation-Rental Report
        </h2>
        <div className="flex gap-3 flex-wrap">
          <input
            type="text"
            placeholder="Search report..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border border-gray-300 rounded-lg px-4 py-2 w-64 focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <button
            onClick={handlePrint}
            className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors inline-flex items-center gap-2"
          >
            <Printer size={18} />
            Print
          </button>
          <button
            onClick={handleExportPDF}
            className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors inline-flex items-center gap-2"
          >
            <Download size={18} />
            Export PDF
          </button>
          <button
            onClick={handleExportExcel}
            className="bg-success text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors inline-flex items-center gap-2"
          >
            <Download size={18} />
            Export Excel
          </button>
        </div>
      </div>

      <div id="print-report" ref={reportRef}>
        <div className="bg-white rounded-xl shadow overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-gray-600">
                <tr>
                  <th colSpan="4" className="px-4 py-3 bg-blue-50 text-primary font-semibold">
                    Customer Information
                  </th>
                  <th colSpan="5" className="px-4 py-3 bg-blue-50 text-primary font-semibold">
                    Vehicle Information
                  </th>
                  <th colSpan="4" className="px-4 py-3 bg-blue-50 text-primary font-semibold">
                    Reservation Information
                  </th>
                  <th colSpan="4" className="px-4 py-3 bg-blue-50 text-primary font-semibold">
                    Rental Information
                  </th>
                </tr>
                <tr>
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">National ID</th>
                  <th className="px-4 py-3">Phone</th>
                  <th className="px-4 py-3">Plate</th>
                  <th className="px-4 py-3">Brand</th>
                  <th className="px-4 py-3">Model</th>
                  <th className="px-4 py-3">Year</th>
                  <th className="px-4 py-3">Type</th>
                  <th className="px-4 py-3">Res. Date</th>
                  <th className="px-4 py-3">Start</th>
                  <th className="px-4 py-3">End</th>
                  <th className="px-4 py-3">Res. Status</th>
                  <th className="px-4 py-3">Rent. Date</th>
                  <th className="px-4 py-3">Return</th>
                  <th className="px-4 py-3">Fee</th>
                  <th className="px-4 py-3">Rent. Status</th>
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan="16" className="text-center py-8 text-gray-400">
                      No data found.
                    </td>
                  </tr>
                ) : (
                  filtered.map((r, i) => (
                    <tr key={i} className="border-t hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3 font-medium">{r.CustomerName}</td>
                      <td className="px-4 py-3">{r.NationalID}</td>
                      <td className="px-4 py-3">{r.CustomerPhone}</td>
                      <td className="px-4 py-3">{r.PlateNumber}</td>
                      <td className="px-4 py-3">{r.Brand}</td>
                      <td className="px-4 py-3">{r.Model}</td>
                      <td className="px-4 py-3">{r.Year}</td>
                      <td className="px-4 py-3">{r.VehicleType}</td>
                      <td className="px-4 py-3">{r.ReservationDate?.split("T")[0]}</td>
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
                        {r.RentalDate?.split("T")[0] || "—"}
                      </td>
                      <td className="px-4 py-3">
                        {r.ReturnDate?.split("T")[0] || "—"}
                      </td>
                      <td className="px-4 py-3">
                        {r.RentalFee ? `$${r.RentalFee}` : "—"}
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
                          "—"
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
