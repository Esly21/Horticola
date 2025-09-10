import React from "react";
import { cva } from "class-variance-authority";

const switchVariants = cva(
  "inline-flex h-[24px] w-[44px] shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-slate-950 focus-visible:ring-offset-white disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-slate-900 data-[state=unchecked]:bg-slate-200 dark:focus-visible:ring-slate-300 dark:focus-visible:ring-offset-slate-950 dark:data-[state=checked]:bg-slate-50 dark:data-[state=unchecked]:bg-slate-800",
  {
    variants: {},
    defaultVariants: {},
  }
);

const thumbVariants = cva(
  "pointer-events-none block h-5 w-5 rounded-full bg-white shadow-lg ring-0 transition-transform data-[state=checked]:translate-x-5 data-[state=unchecked]:translate-x-0 dark:bg-slate-950",
  {
    variants: {},
    defaultVariants: {},
  }
);

export function Switch({ className, checked, onChange, ...props }) {
  return (
    <button
      className={switchVariants({ className })}
      data-state={checked ? "checked" : "unchecked"}
      onClick={() => onChange(!checked)}
      type="button"
      {...props}
    >
      <span className={thumbVariants()} data-state={checked ? "checked" : "unchecked"} />
    </button>
  );
}
