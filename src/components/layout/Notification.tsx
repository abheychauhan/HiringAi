"use client";

import { Bell } from "lucide-react";
import React, { useRef, useState } from "react";

export default function Notification() {
  const [openNotif, setOpenNotif] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleMouseEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setOpenNotif(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setOpenNotif(false);
    }, 150);
  };

  const notifications = [
    { id: 1, text: "New candidate applied for Frontend Dev" },
    { id: 2, text: "Interview scheduled with Sarah" },
    { id: 3, text: "AI matched 12 new profiles" },
  ];

  const unreadCount = notifications.length;

  return (
    <div
      className="relative"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Bell Button */}
      <button
        onClick={() => setOpenNotif(!openNotif)}
        className="relative p-2 rounded-full hover:bg-gray-100 transition"
      >
        <Bell
          className={`text-gray-600 transition ${
            openNotif ? "text-green-600" : ""
          }`}
          size={22}
          strokeWidth={2.5}
        />

        {/* Badge */}
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full animate-pulse">
            {unreadCount}
          </span>
        )}
      </button>

      {/* Dropdown */}
      <div
        className={`
          absolute right-0 mt-5 p-4 w-60 bg-white rounded-2xl shadow-xl border
          transition-all duration-300 origin-top-right z-50
          ${
            openNotif
              ? "opacity-100 scale-100 translate-y-0"
              : "opacity-0 scale-95 -translate-y-2 pointer-events-none"
          }
        `}
      >
        <h4 className="font-semibold text-gray-700 mb-3">
          Notifications
        </h4>

        <div className="max-h-60 overflow-y-auto">
          {notifications.map((item) => (
            <div
              key={item.id}
              className="text-sm text-gray-600 p-2 rounded-lg hover:bg-gray-100 transition cursor-pointer"
            >
              {item.text}
            </div>
          ))}
        </div>

        <button className="w-full mt-4 text-sm text-green-600 font-medium hover:underline">
          View all
        </button>
      </div>
    </div>
  );
}