"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import {
  Folder,
  Settings,
  FileSearch,
  X,
  LogOut,
  ChartBar,
} from "lucide-react";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const navigation = [
  {
    name: "Document Chat",
    href: "/chat",
    icon: ChartBar,
  },
  {
    name: "Documents",
    href: "/documents",
    icon: Folder,
  },
  {
    name: "Settings",
    href: "/settings",
    icon: Settings,
  },
];

const Sidebar = ({ isOpen, onClose }: SidebarProps) => {
  const pathname = usePathname();

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 md:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`
          fixed inset-y-0 left-0 z-50 flex w-58
          flex-col border-r border-slate-200 bg-white
          transition-transform duration-300
          md:relative md:translate-x-0
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        {/* Logo */}
        <div className="flex h-14.25 shrink-0 items-center justify-between border-b border-slate-200 px-4">
          <Link
            href="/"
            onClick={onClose}
            className="flex items-center gap-2.5"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white">
              <FileSearch size={19} strokeWidth={2.2} />
            </div>

            <span className="text-[15px] font-bold tracking-tight text-slate-900">
              DocIQ
            </span>
          </Link>

          <button
            onClick={onClose}
            className="rounded-md p-1 text-slate-500 hover:bg-slate-100 md:hidden"
            aria-label="Close sidebar"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1 px-2.5 py-4">
          {navigation.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={onClose}
                className={`
                  flex items-center gap-3 rounded-lg px-3 py-2.5
                  text-[13px] font-medium transition-colors
                  ${
                    isActive
                      ? "bg-blue-50 text-blue-700"
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  }
                `}
              >
                <Icon
                  size={17}
                  strokeWidth={2}
                  className={isActive ? "text-blue-600" : "text-slate-500"}
                />

                {item.name}
              </Link>
            );
          })}
        </nav>

        {/* Profile footer */}
        <div className="shrink-0 border-t border-slate-200 p-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-50 text-[11px] font-semibold text-blue-700">
              DU
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-semibold text-slate-800">
                Demo User
              </p>

              <p className="truncate text-[11px] text-slate-500">
                demo@gmail.com
              </p>
            </div>
          </div>

          <button
            type="button"
            className="mt-4 flex w-full items-center gap-2 rounded-md text-xs font-medium text-slate-500 transition-colors hover:text-red-600"
          >
            <LogOut size={15} />
            Log out
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
