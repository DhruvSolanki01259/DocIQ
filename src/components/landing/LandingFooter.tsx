import Link from "next/link";
import { FileSearch } from "lucide-react";

const LandingFooter = () => {
  return (
    <footer className="border-t border-slate-200 bg-white px-5 py-7 sm:px-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
        <Link href="/" className="flex items-center gap-2">
          <FileSearch size={18} className="text-blue-600" />
          <span className="text-sm font-bold text-slate-900">DocIQ</span>
        </Link>

        <p className="text-[11px] text-slate-500">
          © 2026 DocIQ. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default LandingFooter;
