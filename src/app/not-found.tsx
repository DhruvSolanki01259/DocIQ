import Link from "next/link";
import { FileSearch, Home, SearchX } from "lucide-react";

const NotFound = () => {
  return (
    <main className="flex min-h-dvh items-center justify-center bg-[#f8fafc] px-5 py-12">
      <div className="w-full max-w-md text-center">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
          <SearchX size={32} strokeWidth={1.7} />
        </div>

        <h1 className="text-7xl font-bold tracking-tight text-blue-600 sm:text-8xl">
          404
        </h1>

        <h2 className="mt-5 text-xl font-semibold text-slate-900 sm:text-2xl">
          Page not found
        </h2>

        <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-slate-500">
          Sorry, we couldn`t find the page you`re looking for. It may have been
          moved, deleted, or the URL might be incorrect.
        </p>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
          >
            <Home size={16} />
            Back to Home
          </Link>
        </div>

        <div className="mt-12 flex items-center justify-center gap-2">
          <FileSearch size={17} className="text-blue-600" />

          <span className="text-xs font-semibold text-slate-600">DocIQ</span>

          <span className="text-xs text-slate-400">
            | AI-Powered Document Intelligence
          </span>
        </div>
      </div>
    </main>
  );
};

export default NotFound;
