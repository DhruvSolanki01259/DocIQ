"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";

import { FileSearch, X, MessageSquareText } from "lucide-react";
import UploadDocument from "../documents/UploadDocument";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const navigation = [
  {
    name: "Document Chat",
    href: "/chat",
    icon: MessageSquareText,
  },
];

const Sidebar = ({ isOpen, onClose }: SidebarProps) => {
  const pathname = usePathname();

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 md:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`
          fixed inset-y-0 left-0 z-50 flex w-64 shrink-0
          flex-col border-r border-slate-200 bg-white
          transition-transform duration-300
          md:relative md:translate-x-0
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        {/* Logo */}
        <div className="flex h-14 shrink-0 items-center justify-between border-b border-slate-200 px-4">
          <Link
            href="/"
            onClick={onClose}
            className="flex items-center gap-2.5"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white">
              <FileSearch size={19} />
            </div>

            <span className="text-[15px] font-bold text-slate-900">DocIQ</span>
          </Link>

          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1 text-slate-500 hover:bg-slate-100 md:hidden"
            aria-label="Close sidebar"
          >
            <X size={20} />
          </button>
        </div>

        {/* Sidebar Content */}
        <div className="flex min-h-0 flex-1 flex-col overflow-y-auto">
          {/* Upload Section */}
          <div className="border-b border-slate-100 p-3">
            <UploadDocument />
          </div>

          {/* Navigation */}
          <nav className="flex-1 space-y-1 px-2.5 py-4">
            <p className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              Workspace
            </p>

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
                    className={isActive ? "text-blue-600" : "text-slate-500"}
                  />
                  {item.name}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Footer */}
        <div className="shrink-0 border-t border-slate-100 px-4 py-3">
          <p className="text-[10px] text-slate-400">
            DocIQ · Document Intelligence
          </p>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
