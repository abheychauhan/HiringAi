"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { DropletIcon } from "lucide-react";
import { ArrowCircleDownSharp } from "@mui/icons-material";

interface DropdownProps {
  options: string[];
  value: string;
  onChange: (value: string) => void;
  label?: string;
}

export default function AnimatedDropdown({
  options,
  value,
  onChange,
  label,
}: DropdownProps) {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close when clicking outside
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
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div ref={dropdownRef} className="relative min-w-40 z-50">
      {label && (
        <p className="text-xs text-gray-500 mb-1 font-medium">
          {label}
        </p>
      )}

      {/* Trigger */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="
          w-full flex items-center justify-between
          bg-white
          border border-gray-200
          rounded-xl px-4 py-2.5
          text-sm font-medium text-gray-700
          shadow-sm
          hover:shadow-md
          transition-all duration-300
          focus:outline-none focus:ring-2 focus:ring-green-500
        "
      >
        {value}

        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.25 }}
          className="ml-2 text-gray-400"
        >
          <ArrowCircleDownSharp/>
        </motion.span>
      </button>

      {/* Dropdown */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="
              absolute left-0 mt-2 w-full
              bg-white
              border border-gray-200
              rounded-xl
              shadow-2xl
              overflow-hidden
              z-[9999]
            "
          >
            {options.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => {
                  onChange(option);
                  setOpen(false);
                }}
                className={`
                  w-full text-left px-4 py-2.5 text-sm
                  transition-colors duration-200
                  ${
                    value === option
                      ? "bg-green-50 text-green-600 font-semibold"
                      : "text-gray-600 hover:bg-gray-50"
                  }
                `}
              >
                {option}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}