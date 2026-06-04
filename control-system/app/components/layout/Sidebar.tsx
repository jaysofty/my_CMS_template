"use client";

import {
  FiHome,
  FiUsers,
  FiSettings,
  FiBell,
  FiMail,
} from "react-icons/fi";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();

  const menu = [
    {
      name: "Dashboard",
      href: "/dashboard",
      icon: <FiHome />,
    },
    {
      name: "Users",
      href: "/dashboard/users",
      icon: <FiUsers />,
    },
    {
      name: "Notifications",
      href: "/dashboard/notifications",
      icon: <FiBell />,
    },
    {
      name: "Email",
      href: "/dashboard/email",
      icon: <FiMail />,
    },
    {
      name: "Settings",
      href: "/dashboard/settings",
      icon: <FiSettings />,
    },
  ];

  return (
    <div className="w-64 min-h-screen bg-base-100 border-r p-4">
      {/* Logo / Title */}
     <h2 className="text-xl font-bold mb-6 text-base-content">
  Control Panel
</h2>

      {/* Menu */}
      <ul className="space-y-2">
        {menu.map((item) => {
          const active = pathname === item.href;

          return (
            <li key={item.href}>
             <Link
  href={item.href}
  className={`flex items-center gap-3 px-4 py-2 rounded-lg transition-all
    ${
      active
        ? "bg-primary text-primary-content"
        : "hover:bg-base-200 text-base-content"
    }`}
>
                <span className="text-lg">{item.icon}</span>
                <span>{item.name}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}