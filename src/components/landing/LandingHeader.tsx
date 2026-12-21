import Link from "next/link";
import { FileSearch, ArrowRight } from "lucide-react";

interface LandingHeaderProps {
  user: {
    name: string;
    email: string;
  } | null;
}

const LandingHeader = ({ user }: LandingHeaderProps) => {
  return (
    <header className="fixed left-1/2 top-4 z-50 w-[calc(100%-2rem)] max-w-7xl -translate-x-1/2">
      <div className="flex h-17 items-center justify-between rounded-2xl border border-slate-200/80 bg-white/85 px-4 shadow-lg shadow-slate-900/5 backdrop-blur-xl sm:px-7">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-white">
            <FileSearch size={21} />
          </div>

          <span className="text-lg font-bold tracking-tight text-slate-900">
            DocIQ
          </span>
        </Link>

        {/* Navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          <a
            href="#features"
            className="text-sm text-slate-600 transition hover:text-blue-600"
          >
            Features
          </a>

          <a
            href="#how-it-works"
            className="text-sm text-slate-600 transition hover:text-blue-600"
          >
            How It Works
          </a>

          <a
            href="#about"
            className="text-sm text-slate-600 transition hover:text-blue-600"
          >
            About
          </a>
        </nav>

        {/* Authentication CTA */}
        <div className="flex items-center gap-3">
          {user ? (
            <span className="hidden text-xs font-medium text-slate-600 sm:block">
              Welcome, {user.name}
            </span>
          ) : (
            <Link
              href="/login"
              className="hidden text-sm font-medium text-slate-600 transition hover:text-blue-600 sm:block"
            >
              Sign In
            </Link>
          )}

          <Link
            href={user ? "/documents" : "/register"}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-blue-700"
          >
            {user ? "Open Documents" : "Get Started"}
            <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </header>
  );
};

export default LandingHeader;
