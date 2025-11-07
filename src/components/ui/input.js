import React from "react";
import { cva } from "class-variance-authority";

const inputVariants = cva(
  "flex h-9 w-full rounded-md border border-gray-200 bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-gray-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gray-950 disabled:cursor-not-allowed disabled:opacity-50",
  {
    variants: {
      type: {
        default: "bg-white",
        file: "bg-transparent",
      },
    },
    defaultVariants: {
      type: "default",
    },
  }
);

export function Input({ className, type, ...props }) {
  return (
    <input
      type={type}
      className={inputVariants({ type, className })}
      {...props}
    />
  );
}
