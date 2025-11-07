import React from "react";
import { cva } from "class-variance-authority";

const skeletonVariants = cva(
  "animate-pulse rounded-md bg-gray-200",
  {
    variants: {},
    defaultVariants: {},
  }
);

export function Skeleton({ className, ...props }) {
  return (
    <div
      className={skeletonVariants({ className })}
      {...props}
    />
  );
}
