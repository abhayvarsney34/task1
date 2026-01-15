import React from "react";

const Step2Address = ({ data, onChange }) => {
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-slate-100">
        Address Details
      </h3>

      <div className="space-y-3">
        <div className="space-y-1.5">
          <label className="block text-xs font-medium uppercase tracking-wide text-slate-400">
            Address
          </label>
          <input
            type="text"
            value={data.address}
            onChange={(e) =>
              onChange("addressInfo", "address", e.target.value)
            }
            className="w-full rounded-lg border border-slate-700 bg-slate-900/70 px-3 py-2 text-sm text-slate-100 outline-none ring-0 transition focus:border-teal-400 focus:ring-2 focus:ring-teal-500/40 placeholder:text-slate-500"
            placeholder="Street and house number"
          />
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-medium uppercase tracking-wide text-slate-400">
            City
          </label>
          <input
            type="text"
            value={data.city}
            onChange={(e) =>
              onChange("addressInfo", "city", e.target.value)
            }
            className="w-full rounded-lg border border-slate-700 bg-slate-900/70 px-3 py-2 text-sm text-slate-100 outline-none ring-0 transition focus:border-teal-400 focus:ring-2 focus:ring-teal-500/40 placeholder:text-slate-500"
            placeholder="City"
          />
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-medium uppercase tracking-wide text-slate-400">
            Pincode
          </label>
          <input
            type="text"
            value={data.pincode}
            onChange={(e) =>
              onChange("addressInfo", "pincode", e.target.value)
            }
            className="w-full rounded-lg border border-slate-700 bg-slate-900/70 px-3 py-2 text-sm text-slate-100 outline-none ring-0 transition focus:border-teal-400 focus:ring-2 focus:ring-teal-500/40 placeholder:text-slate-500"
            placeholder="6-digit postal code"
          />
        </div>
      </div>
    </div>
  );
};

export default Step2Address;
