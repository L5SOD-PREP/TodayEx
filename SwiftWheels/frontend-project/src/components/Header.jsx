import { useEffect, useState } from "react";

export default function Header() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const u = sessionStorage.getItem("user");
    if (u) setUser(JSON.parse(u));
  }, []);

  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between shadow-sm">
      <h1 className="text-xl font-semibold text-gray-800">
        Vehicle Reservation System
      </h1>
      <div className="flex items-center gap-3">
        <span className="text-sm text-gray-500">Welcome,</span>
        <span className="font-medium text-gray-700">
          {user?.Username || "User"}
        </span>
        <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-sm font-bold">
          {user?.Username?.[0]?.toUpperCase() || "U"}
        </div>
      </div>
    </header>
  );
}
