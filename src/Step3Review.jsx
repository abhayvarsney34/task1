import React from "react";

const Step3Review = ({ data }) => {
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-slate-100">
        Review &amp; Submit
      </h3>

      <div className="space-y-3">
        <div className="rounded-lg border border-slate-800 bg-slate-900/70 p-3">
          <h4 className="text-sm font-semibold text-slate-200 mb-2">
            Personal Info
          </h4>
          <dl className="space-y-1 text-sm text-slate-300">
            <div className="flex justify-between gap-4">
              <dt className="text-slate-400">First Name</dt>
              <dd className="font-medium">
                {data.personalInfo.firstName || "—"}
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-slate-400">Last Name</dt>
              <dd className="font-medium">
                {data.personalInfo.lastName || "—"}
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-slate-400">Email</dt>
              <dd className="font-medium break-all">
                {data.personalInfo.email || "—"}
              </dd>
            </div>
          </dl>
        </div>

        <div className="rounded-lg border border-slate-800 bg-slate-900/70 p-3">
          <h4 className="text-sm font-semibold text-slate-200 mb-2">
            Address Info
          </h4>
          <dl className="space-y-1 text-sm text-slate-300">
            <div className="flex justify-between gap-4">
              <dt className="text-slate-400">Address</dt>
              <dd className="font-medium">
                {data.addressInfo.address || "—"}
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-slate-400">City</dt>
              <dd className="font-medium">
                {data.addressInfo.city || "—"}
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-slate-400">Pincode</dt>
              <dd className="font-medium">
                {data.addressInfo.pincode || "—"}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
};

export default Step3Review;
