import React from "react";

const Step1Personal = ({ data, onChange }) => {
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-slate-100">
        Personal Information
      </h3>

      <div className="space-y-3">
        <div className="space-y-1.5">
          <label className="block text-xs font-medium uppercase tracking-wide text-slate-400">
            First Name
          </label>
          <input
            type="text"
            value={data.firstName}
            onChange={(e) =>
              onChange("personalInfo", "firstName", e.target.value)
            }
            className="w-full rounded-lg border border-slate-700 bg-slate-900/70 px-3 py-2 text-sm text-slate-100 outline-none ring-0 transition focus:border-teal-400 focus:ring-2 focus:ring-teal-500/40 placeholder:text-slate-500"
            placeholder="Enter your first name"
          />
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-medium uppercase tracking-wide text-slate-400">
            Last Name
          </label>
          <input
            type="text"
            value={data.lastName}
            onChange={(e) =>
              onChange("personalInfo", "lastName", e.target.value)
            }
            className="w-full rounded-lg border border-slate-700 bg-slate-900/70 px-3 py-2 text-sm text-slate-100 outline-none ring-0 transition focus:border-teal-400 focus:ring-2 focus:ring-teal-500/40 placeholder:text-slate-500"
            placeholder="Enter your last name"
          />
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-medium uppercase tracking-wide text-slate-400">
            Email
          </label>
          <input
            type="email"
            value={data.email}
            onChange={(e) =>
              onChange("personalInfo", "email", e.target.value)
            }
            className="w-full rounded-lg border border-slate-700 bg-slate-900/70 px-3 py-2 text-sm text-slate-100 outline-none ring-0 transition focus:border-teal-400 focus:ring-2 focus:ring-teal-500/40 placeholder:text-slate-500"
            placeholder="you@example.com"
          />
        </div>
      </div>
    </div>
  );
};

export default Step1Personal;
