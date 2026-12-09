import React from "react";
import { studentCollegeName } from "../utils/college";

export const CollegeIdentity = ({ profile, className = "" }) => (
  <div className={`flex items-center gap-2 text-sm text-slate-600 ${className}`}>
    <img
      src={`${process.env.PUBLIC_URL}/college-logo.png`}
      alt="College logo"
      className="h-10 w-10 shrink-0 rounded-md bg-white object-contain p-0.5"
    />
    <div className="min-w-0">
      <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">College</p>
      <p className="break-words leading-snug">{studentCollegeName(profile)}</p>
    </div>
  </div>
);
