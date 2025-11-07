import React from "react";
import { cva } from "class-variance-authority";

const labelVariants = cva(
  "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70",
  {
    variants: {},
    defaultVariants: {},
  }
);

export function Label({ className, ...props }) {
  return (
    <label
      className={labelVariants({ className })}
      {...props}
    />
  );
}
