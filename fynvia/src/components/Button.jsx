--Navbar.jsx
import React from "react";
import { Button } from "./Button";

export const Navbar = () => {
  return (
    <nav className="w-full bg-white shadow-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <h1 className="text-2xl font-bold text-blue-600">Fynvia</h1>

        {/* Links */}
        <div className="hidden md:flex items-center space-x-8">
          <a href="#" className="text-gray-700 hover:text-blue-600">
            Home
          </a>
          <a href="#" className="text-gray-700 hover:text-blue-600">
            Features
          </a>
          <a href="#" className="text-gray-700 hover:text-blue-600">
            How It Works
          </a>
          <a href="#" className="text-gray-700 hover:text-blue-600">
            Support
          </a>
        </div>

        {/* Right Buttons */}
        <div className="flex items-center space-x-3">
          <select className="border rounded-md text-gray-600 text-sm px-2 py-1">
            <option>EN</option>
            <option>FR</option>
          </select>

          <Button variant="outline">Login</Button>
          <Button>Signup</Button>
        </div>
      </div>
    </nav>
  );
};