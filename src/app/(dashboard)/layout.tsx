"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Briefcase,
  Users,
  User,
  HeadphonesIcon,
  LogOut,
  Menu,
  X,
} from "lucide-react";

import ProfileDropdown from "@/components/layout/ProfileDropDown";
import Notification from "@/components/layout/Notification";

const navLinks = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Job Openings", href: "/job-openings", icon: Briefcase },
  { name: "Candidate Pool", href: "/candidate-pool", icon: Users },
  { name: "Profile", href: "/profile", icon: User },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const pathname = usePathname();

  const closeSidebar = () => setIsSidebarOpen(false);

  

  return (
    <div className="flex h-screen w-full bg-[#f8fafc] overflow-hidden">

      {/* MOBILE OVERLAY */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
          onClick={closeSidebar}
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={`
        fixed md:static inset-y-0 left-0 z-50
        w-64 md:w-16 lg:w-64
        bg-white border-r border-gray-200
        flex flex-col
        transition-transform duration-300
        ${isSidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
      `}
      >

        {/* LOGO */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-gray-200">

          {/* Desktop Logo */}
          <div className="hidden lg:flex items-center gap-2 font-bold text-green-600 text-lg">
            <div className="w-8 h-8 bg-green-600 text-white flex items-center justify-center rounded-md">
              <Briefcase size={18} />
            </div>
            HiringBazaar
          </div>

          {/* Tablet Logo */}
          <div className="hidden md:flex lg:hidden w-full justify-center">
            <div className="w-8 h-8 bg-green-600 text-white flex items-center justify-center rounded-md">
              <Briefcase size={18} />
            </div>
          </div>

          {/* Mobile Logo */}
          <div className="flex md:hidden items-center gap-2 text-green-600 font-bold">
            <div className="w-8 h-8 bg-green-600 text-white flex items-center justify-center rounded-md">
              <Briefcase size={18} />
            </div>
            HiringBazaar
          </div>

          {/* Close Button */}
          <button
            onClick={closeSidebar}
            className="md:hidden text-gray-500"
          >
            <X size={22} />
          </button>

        </div>

        {/* NAVIGATION */}
        <nav
          suppressHydrationWarning
          className="flex-1 mt-4 px-2 lg:px-4 space-y-2 overflow-y-auto"
        >

          {navLinks.map((link) => {

            const Icon = link.icon;
            const isActive = pathname.startsWith(link.href);

            return (
              <Link
                key={link.name}
                href={link.href}
                onClick={closeSidebar}
                className={`
                flex items-center
                gap-3
                px-3 py-3
                rounded-xl
                font-medium
                transition-colors
                md:justify-center lg:justify-start
                ${
                  isActive
                    ? "bg-green-500 text-white"
                    : "text-gray-600 hover:bg-green-50 hover:text-green-600"
                }
              `}
              >

                <Icon size={20} />

                <span className="md:hidden lg:inline">
                  {link.name}
                </span>

              </Link>
            );
          })}

          {/* SUPPORT + LOGOUT */}
          <div className="pt-4 mt-4 border-t border-gray-100 space-y-2">

            <Link
              href="/support"
              className={`
              flex items-center gap-3 px-3 py-3 rounded-xl
              font-medium transition-colors
              md:justify-center lg:justify-start
              ${
                pathname.startsWith("/support")
                  ? "bg-green-500 text-white"
                  : "text-gray-600 hover:bg-gray-50"
              }
            `}
            >
              <HeadphonesIcon size={20} />
              <span className="md:hidden lg:inline">
                Support
              </span>
            </Link>

            <button
              className="
              flex items-center gap-3 px-3 py-3 rounded-xl
              font-medium text-gray-600
              hover:bg-red-50 hover:text-red-600
              md:justify-center lg:justify-start
            "
            >
              <LogOut size={20} />

              <span className="md:hidden lg:inline">
                Logout
              </span>

            </button>

          </div>

        </nav>

        {/* FOOTER */}
        <div className="hidden lg:block p-6 text-xs text-gray-400">
          <p>Version 1.0.0</p>
          <p>© 2026 HiringBazaar</p>
        </div>

      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">

        {/* HEADER */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 lg:px-10">

          {/* MOBILE MENU */}
          <div className="flex items-center gap-3 md:hidden">

            <button
              onClick={() => setIsSidebarOpen(true)}
              className="p-2 hover:bg-gray-100 rounded-lg"
            >
              <Menu className="text-green-600" size={24} />
            </button>

            <span className="font-bold text-green-600">
              HB
            </span>

          </div>

          <div className="hidden md:block flex-1" />

          {/* RIGHT SIDE */}
          <div className="flex items-center gap-3">
            <Notification />

            <ProfileDropdown
              name="Abhey Singh"
              role="HR"
              imageUrl={null}
            />
          </div>

        </header>

        {/* PAGE CONTENT */}
        <div className="flex-1 overflow-y-auto p-6 lg:p-10">
          {children}
        </div>

      </main>

    </div>
  );
}