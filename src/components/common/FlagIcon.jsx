import React from "react";
import flags from "../../utils/flagsData";

export default function FlagIcon({ iso, size = 18, className = "" }) {
  const path = flags[iso?.toUpperCase()];
  if (!path) return null; // no flag available, render nothing gracefully
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
    >
      <path d={path} fill="currentColor" />
    </svg>
  );
}
