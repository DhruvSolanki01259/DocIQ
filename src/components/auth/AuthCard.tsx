import { FileSearch } from "lucide-react";

interface AuthCardProps {
  title: string;
  description: string;
  children: React.ReactNode;
}

const AuthCard = ({ title, description, children }: AuthCardProps) => {
  return (
    <div className="w-full max-w-95 rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      {/* Branding */}
      <div className="mb-5 flex flex-col items-center">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white">
            <FileSearch size={19} strokeWidth={2.2} />
          </div>

          <span className="text-base font-bold tracking-tight text-slate-900">
            DocIQ
          </span>
        </div>

        <p className="mt-2 text-[11px] text-slate-500">
          AI-powered document intelligence.
        </p>
      </div>

      {/* Heading */}
      <div className="mb-5 text-center">
        <h1 className="text-xl font-semibold tracking-tight text-slate-900">
          {title}
        </h1>

        <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
          {description}
        </p>
      </div>

      {/* Form */}
      {children}
    </div>
  );
};

export default AuthCard;
