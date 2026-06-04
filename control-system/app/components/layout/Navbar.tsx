// components/layout/Navbar.tsx
"use client";
import ThemeToggle from "../ui/ThemeToggle";
import { FiLogOut, FiUser } from "react-icons/fi";

export default function Navbar() {
  return (
    <div className="navbar bg-base-100 border-b px-6 text-base-content">
      {/* Left */}
      <div className="flex-1 font-bold">Dashboard</div>

      {/* Right */}
      <div className="flex items-center gap-4">
        <ThemeToggle />

        {/* User Dropdown */}
        <div className="dropdown dropdown-end">
          <div
            tabIndex={0}
            role="button"
            className="btn btn-ghost btn-circle avatar"
          >
            <div className="w-10 rounded-full">
              <img alt="User avatar" src="https://i.pravatar.cc/100" />
            </div>
          </div>

          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content mt-3 z-[50] p-2 shadow bg-base-100 rounded-box w-52"
          >
            {/* Profile */}
            <li>
              <a className="flex items-center gap-2">
                <FiUser />
                Profile
              </a>
            </li>
            <div className="divider my-1" />
            <li className="px-3 py-2">
              <p className="font-semibold">John Doe</p>
              <p className="text-xs opacity-60">john@email.com</p>
            </li>
<div className="divider my-1" />
            {/* Logout */}
            <li>
              <button
                onClick={() => {
                  // later replace with real logout logic
                  localStorage.removeItem("token");
                  window.location.href = "/auth/login";
                }}
                className="flex items-center gap-2 text-error"
              >
                <FiLogOut />
                Logout
              </button>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
