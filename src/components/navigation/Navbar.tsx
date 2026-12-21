"use client";

import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";

interface NavbarProps {
  onMenuClick: () => void;
}

const pageDetails: Record<string, { title: string; description: string }> = {
  "/chat": {
    title: "Document Chat",
    description: "Ask questions and get answers from your documents.",
  },
  "/documents": {
    title: "Documents",
    description: "Upload, organize and manage your documents.",
  },
  "/settings": {
    title: "Settings",
    description: "Manage your account preferences.",
  },
};

const Navbar = ({ onMenuClick }: NavbarProps) => {
  const pathname = usePathname();

  const currentPage = pageDetails[pathname] ?? {
    title: "DocIQ",
    description: "AI-powered Document intelligence.",
  };

  return (
    <header className="z-20 flex h-14.25 shrink-0 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-6">
      {/* Page information */}
      <div className="flex min-w-0 items-center gap-3">
        <button
          onClick={onMenuClick}
          aria-label="Open navigation menu"
          className="rounded-md p-1.5 text-slate-600 hover:bg-slate-100 md:hidden"
        >
          <Menu size={21} />
        </button>

        <div className="min-w-0">
          <h1 className="truncate text-sm font-semibold text-slate-900">
            {currentPage.title}
          </h1>

          <p className="hidden text-[11px] text-slate-500 sm:block">
            {currentPage.description}
          </p>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
