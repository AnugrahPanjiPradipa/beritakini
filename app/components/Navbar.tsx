"use client";
import React, { useEffect, useState } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuItems = [
    { name: "Beranda", active: true },
    { name: "Terbaru", active: false },
    { name: "Hiburan", active: false },
    { name: "Gaya Hidup", active: false },
    { name: "Olahraga", active: false },
    { name: "Nasional", active: false },
    { name: "Internasional", active: false },
  ];

  return (
    <nav
      className={`border-b shadow-sm sticky top-0 z-50 ${isScrolled ? "bg-blue-600 border-blue-700 shadow-lg py-2" : "bg-white border-gray-100 shadow-sm py-4"}`}
    >
      <div className="px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative w-10 h-10 flex items-center justify-center">
            <svg
              fill={isScrolled ? "#ffffff" : "#3b82f6"}
              viewBox="0 0 32 32"
              version="1.1"
              xmlns="http://www.w3.org/2000/svg"
              stroke="#3b82f6 "
            >
              <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
              <g
                id="SVGRepo_tracerCarrier"
                strokeLinecap="round"
                stroke-linejoin="round"
              ></g>
              <g id="SVGRepo_iconCarrier">
                {" "}
                <title>crop</title>{" "}
                <path d="M20 8h-4v-4h4v4zM28 16v-4h-4v4h4zM28 24v-4h-4v4h4zM8 4v4h4v-4h-4zM20 16h4v4h-4v8h-16v-16h8v-4h4v4h4v4zM16 16h-8v8h8v-8zM28 4h-4v4h4v-4zM20 8v4h4v-4h-4z"></path>{" "}
              </g>
            </svg>
          </div>
          <span
            className={`font-bold text-xl transition-colors ${isScrolled ? "text-white" : "text-gray-900"}`}
          >
            Berita Kini
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {menuItems.map((item) => (
            <a
              key={item.name}
              href={`#${item.name.toLowerCase().replace(/\s+/g, "-")}`}
              className={`text-sm font-medium transition-colors duration-300 ${
                isScrolled
                  ? "text-white/90 hover:text-white"
                  : item.active
                    ? "text-blue-500"
                    : "text-gray-500 hover:text-gray-900"
              }`}
            >
              {item.name}
            </a>
          ))}
        </div>

        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-gray-500 hover:text-gray-900 focus:outline-none p-2"
          >
            {isOpen ? (
              <svg
                className="w-6 h-6"
                fill="none"
                stroke={isScrolled ? "#ffffff" : "#3b82f6"}
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                className="w-6 h-6"
                fill="none"
                stroke={isScrolled ? "#ffffff" : "#3b82f6"}
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16m-7 6h7"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      <div
        className={`md:hidden overflow-hidden transition-all duration-500 ease-in-out ${
          isOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div
          className={`flex flex-col gap-4 px-6 py-8 items-center ${
            isScrolled ? "bg-blue-700" : "bg-gray-50"
          }`}
        >
          {menuItems.map((item) => (
            <a
              key={item.name}
              href={`#${item.name.toLowerCase().replace(/\s+/g, "-")}`}
              className={`font-medium text-lg transition-colors ${
                isScrolled
                  ? "text-white hover:text-blue-200"
                  : item.active
                    ? "text-blue-500"
                    : "text-gray-600 hover:text-blue-500"
              }`}
              onClick={() => setIsOpen(false)}
            >
              {item.name}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
