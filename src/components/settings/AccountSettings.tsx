import { LogOut, LockKeyhole } from "lucide-react";
import React from "react";

const AccountSettings = () => {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <h2 className="border-b border-slate-100 pb-4 text-sm font-semibold text-slate-900">
        Account
      </h2>

      {/* Change Password */}
      <div className="flex flex-col gap-3 border-b border-slate-100 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <div className="hidden rounded-lg bg-slate-50 p-2 text-slate-500 sm:block">
            <LockKeyhole size={17} />
          </div>

          <div>
            <p className="text-xs font-semibold text-slate-800">Password</p>

            <p className="mt-1 text-[11px] leading-relaxed text-slate-500">
              Update your account password to keep your workspace secure.
            </p>
          </div>
        </div>

        <button
          type="button"
          className="w-full shrink-0 rounded-lg border border-slate-200 px-4 py-2 text-xs font-medium text-slate-700 transition hover:bg-slate-50 sm:w-auto"
        >
          Change Password
        </button>
      </div>

      {/* Logout */}
      <div className="flex flex-col gap-3 pt-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-semibold text-slate-800">Sign out</p>

          <p className="mt-1 text-[11px] leading-relaxed text-slate-500">
            End your current DocIQ session on this device.
          </p>
        </div>

        <button
          type="button"
          className="flex w-full shrink-0 items-center justify-center gap-2 rounded-lg border border-slate-200 px-4 py-2 text-xs font-medium text-red-600 transition hover:border-red-200 hover:bg-red-50 sm:w-auto"
        >
          <LogOut size={14} />
          Logout
        </button>
      </div>
    </section>
  );
};

export default AccountSettings;
