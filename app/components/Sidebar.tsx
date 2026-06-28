"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const sections = [
  {
    title: "MAIN",
    items: [
      ["🏠", "Dashboard", "/dashboard"],
    ],
  },
  {
    title: "OPERATIONS",
    items: [
      ["🚚", "Fleet Management", "/fleet"],
      ["🚛", "Trips", "/trips"],
["🗺️", "Planning", "/planning"],
["📍", "Live Tracking", "/tracking"],
["⛽", "Fuel Management", "/fuel"],
["🔧", "Maintenance", "/maintenance"],
      ["👨", "Drivers", "/drivers"],
      ["🛵", "Couriers", "/couriers"],
      ["📦", "Orders", "/orders"],
      ["🗺️", "Routes", "/routes"],
      ["📍", "Tracking", "/tracking"],
      ["🛰️", "GPS", "/gps"],
      ["🔧", "Maintenance", "/maintenance"],
      ["🏬", "Warehouses", "/warehouses"],
    ],
  },
  {
    title: "CRM",
    items: [
      ["🏢", "Customers", "/customers"],
      ["🤝", "Suppliers", "/suppliers"],
      ["📋", "Projects", "/projects"],
    ],
  },
  {
    title: "FINANCE",
    items: [
      ["💰", "Finance", "/finance"],
      ["🧾", "Invoices", "/invoices"],
    ["💵", "Payments", "/payments"],
    ["🏦", "Expenses", "/expenses"],
    ["📊", "Reports", "/reports"],
    ["📑", "Contracts", "/contracts"],
    ],
  },
  {
    title: "HR",
    items: [
      ["👥", "HR", "/hr"],
      ["📁", "Documents", "/documents"],
    ],
  },
  {
    title: "AI & APPS",
    items: [
      ["🤖", "AI Assistant", "/ai"],
      ["📱", "Driver App", "/driver-app"],
      ["🛵", "Courier App", "/courier-app"],
      ["🌐", "Customer Portal", "/customer-portal"],
      ["🏪", "Vendor Portal", "/vendor-portal"],
      ["💬", "WhatsApp", "/whatsapp"],
    ],
  },
  {
    title: "ADMIN",
    items: [
      ["👤", "Users", "/users"],
      ["🔐", "Roles", "/roles"],
      ["🛡️", "Permissions", "/permissions"],
      ["⚙️", "Settings", "/settings"],
    ],
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-72 h-screen overflow-y-auto bg-slate-900 border-r border-slate-800">

      <div className="p-6 border-b border-slate-800">

        <h1 className="text-3xl font-bold text-blue-500">
          Wings AI
        </h1>

        <p className="text-gray-400 text-sm mt-1">
          Transportation ERP
        </p>

      </div>

      <div className="p-4 space-y-6">

        {sections.map((section) => (

          <div key={section.title}>

            <p className="text-xs text-gray-500 uppercase mb-2">
              {section.title}
            </p>

            <div className="space-y-1">

              {section.items.map(([icon, title, href]) => (

                <Link
                  key={href}
                  href={href}
                  className={`flex items-center gap-3 rounded-xl px-4 py-3 transition ${
                    pathname === href
                      ? "bg-blue-600 text-white"
                      : "hover:bg-slate-800 text-gray-300"
                  }`}
                >
                  <span>{icon}</span>
                  <span>{title}</span>
                </Link>

              ))}

            </div>

          </div>

        ))}

      </div>

    </aside>
  );
}