import { Search, Bell } from "lucide-react";

function Navbar() {
  return (
    <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-8">
      {/* Page Information */}
      <div>
        <h2 className="text-xl font-semibold text-slate-800">Dashboard</h2>

        <p className="text-sm text-slate-500">Track your career journey</p>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-6">
        {/* Search */}
        <div className="flex items-center gap-2 bg-slate-100 px-4 py-2 rounded-lg">
          <Search size={18} className="text-slate-500" />

          <input
            type="text"
            placeholder="Search..."
            className="bg-transparent outline-none text-sm w-32"
          />
        </div>

        {/* Notification */}
        <button className="text-slate-600 hover:text-indigo-600">
          <Bell size={21} />
        </button>

        {/* Profile */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold">
            K
          </div>

          <span className="text-sm font-medium text-slate-700">My Account</span>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
