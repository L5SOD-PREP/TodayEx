export default function StatCard({ icon, count, title, color }) {
  return (
    <div className="bg-white rounded-xl shadow p-5 flex items-center gap-4 hover:shadow-md transition-shadow">
      <div
        className="w-12 h-12 rounded-lg flex items-center justify-center"
        style={{ backgroundColor: color + "20", color: color }}
      >
        {icon}
      </div>
      <div>
        <p className="text-2xl font-bold text-gray-800">{count}</p>
        <p className="text-sm text-gray-500">{title}</p>
      </div>
    </div>
  );
}
