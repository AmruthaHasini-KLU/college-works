--footer.jsx
import React from "react";

export const Footer = () => {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 mt-12 py-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between px-6">
        <p className="text-gray-600 text-sm">
          © {new Date().getFullYear()} Fynvia. All rights reserved.
        </p>

        <div className="flex space-x-6 mt-3 md:mt-0">
          <a href="#" className="text-gray-600 hover:text-blue-600 text-sm">
            Privacy Policy
          </a>
          <a href="#" className="text-gray-600 hover:text-blue-600 text-sm">
            Terms of Service
          </a>
          <a href="#" className="text-gray-600 hover:text-blue-600 text-sm">
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
};