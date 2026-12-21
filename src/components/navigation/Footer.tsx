import Link from "next/link";
import { FileSearch } from "lucide-react";

const Footer = () => {
  return (
    <footer className="shrink-0 border-t border-slate-200 bg-white px-4 py-4 sm:px-6">
      <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
        {/* Copyright */}
        <div className="flex items-center gap-2">
          <FileSearch size={15} className="text-blue-600" />

          <span className="text-[11px] text-slate-500">
            © 2026 DocIQ. All rights reserved.
          </span>
        </div>

        {/* Footer links */}
        <div className="flex items-center gap-4">
          <Link
            href="/"
            className="text-[11px] text-slate-500 transition hover:text-blue-600"
          >
            Home
          </Link>

          <Link
            href="/settings"
            className="text-[11px] text-slate-500 transition hover:text-blue-600"
          >
            Settings
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
