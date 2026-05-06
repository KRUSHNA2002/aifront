import { useState } from 'react';
import {
  FaBars,
  FaUserCircle,
  FaUser,
  FaSignOutAlt
} from 'react-icons/fa';

export default function Navbar({
  sidebarOpen,
  setSidebarOpen
}) {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <div className="bg-white rounded-xl shadow p-4 mb-4 flex justify-between items-center relative">

      {/* Sidebar toggle */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="text-2xl"
      >
        <FaBars />
      </button>

      {/* Title */}
      {/* <h2 className="text-xl font-bold">
        Admin Panel
      </h2> */}

      {/* Admin profile */}
      <div className="relative">

        <button
          onClick={() =>
            setDropdownOpen(!dropdownOpen)
          }
          className="text-3xl text-gray-700"
        >
          <FaUserCircle />
        </button>

        {/* Dropdown */}
        {dropdownOpen && (
          <div className="absolute right-0 mt-3 w-44 bg-white shadow-lg rounded-xl border z-50">

            <button
              className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-100"
            >
              <FaUser />
              Profile
            </button>

            <button
              className="w-full flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-gray-100"
            >
              <FaSignOutAlt />
              Logout
            </button>

          </div>
        )}

      </div>
    </div>
  );
}