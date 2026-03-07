"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, User, Settings, LogOut } from "lucide-react";

interface ProfileDropdownProps {
  name: string;
  role?: string;
  imageUrl?: string | null;
}

export default function ProfileDropdown({
  name,
  role,
}: ProfileDropdownProps) {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const initial = name?.charAt(0).toUpperCase() || "?";


  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  
  const handleMouseEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setOpen(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setOpen(false);
    }, 150);
  };

  return (
    <div
      ref={dropdownRef}
      className="relative"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Button */}
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-3 px-3 py-2 rounded-full hover:bg-gray-100 transition"
      >
        <div className="text-right hidden sm:block">
          <p className="text-sm font-medium text-gray-700">{name}</p>
          <p className="text-xs text-gray-400">{role}</p>
        </div>

        <div className="w-9 h-9 bg-green-600 text-white rounded-full flex items-center justify-center font-semibold">
          {initial}
        </div>

        <ChevronDown
          size={20}
          strokeWidth={3}
          className={`transition-transform duration-300 text-green-500 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* Dropdown */}
      <div
        className={`absolute right-0 mt-3 w-56 bg-white rounded-2xl shadow-xl border
        transition-all duration-200 origin-top-right z-50
        ${
          open
            ? "opacity-100 scale-100 translate-y-0"
            : "opacity-0 scale-95 -translate-y-2 pointer-events-none"
        }`}
      >
        <div className="p-2">
          <DropdownItem icon={<User size={16} />} label="My Profile" />
          <DropdownItem icon={<Settings size={16} />} label="Settings" />
          <div className="border-t my-2" />
          <DropdownItem icon={<LogOut size={16} />} label="Logout" danger />
        </div>
      </div>
    </div>
  );
}

function DropdownItem({
  icon,
  label,
  danger,
}: {
  icon: React.ReactNode;
  label: string;
  danger?: boolean;
}) {
  return (
    <button
      className={`w-full flex items-center gap-3 px-4 py-2 rounded-xl text-sm transition
      ${
        danger
          ? "text-red-500 hover:bg-red-50"
          : "text-gray-700 hover:bg-gray-100"
      }`}
    >
      {icon}
      {label}
    </button>
  );
}