--Sidebar.jsx
import React from "react";

export const Sidebar = () => {
  return (
    <aside className="w-64 bg-white border-r h-screen p-6 flex flex-col space-y-4">
      <h2 className="text-xl font-semibold text-blue-600">Fynvia</h2>
      <nav className="flex flex-col space-y-2">
        <a href="#" className="text-gray-700 hover:text-blue-600">
          Dashboard
        </a>
        <a href="#" className="text-gray-700 hover:text-blue-600">
          Users
        </a>
        <a href="#" className="text-gray-700 hover:text-blue-600">
          Loans
        </a>
        <a href="#" className="text-gray-700 hover:text-blue-600">
          Reports
        </a>
        <a href="#" className="text-gray-700 hover:text-blue-600">
          Settings
        </a>
      </nav>
    </aside>
  );
};