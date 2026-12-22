
import { Search, Bell, Menu } from "lucide-react";

function Navbar({ onMenuClick }) {
  return (
    <header className="flex min-h-20 items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 py-3 sm:px-8">

      {/* Left Section */}
      <div className="flex min-w-0 items-center gap-3">

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={onMenuClick}
          className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 md:hidden"
          aria-label="Open navigation menu"
        >
          <Menu size={23} />
        </button>

        <div>
          <h2 className="text-lg font-semibold text-slate-800 sm:text-xl">
            Dashboard
          </h2>

          <p className="hidden text-sm text-slate-500 sm:block">
            Track your career journey
          </p>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex shrink-0 items-center gap-3 sm:gap-6">

        {/* Search */}
        <div className="hidden items-center gap-2 rounded-lg bg-slate-100 px-3 py-2 sm:flex sm:px-4">
          <Search size={18} className="text-slate-500" />

          <input
            type="text"
            placeholder="Search..."
            className="w-20 bg-transparent text-sm outline-none sm:w-32"
          />
        </div>

        {/* Notification */}
        <button
          type="button"
          aria-label="Notifications"
          className="text-slate-600 hover:text-indigo-600"
        >
          <Bell size={21} />
        </button>

        {/* Profile */}
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-100 font-bold text-indigo-700 sm:h-10 sm:w-10">
            K
          </div>

          <span className="hidden text-sm font-medium text-slate-700 sm:block">
            My Account
          </span>
        </div>

      </div>
    </header>
  );
}

export default Navbar;
