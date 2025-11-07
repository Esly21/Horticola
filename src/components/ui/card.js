import React from "react";
import { cva } from "class-variance-authority";

const cardVariants = cva(
  "rounded-lg border bg-card text-card-foreground shadow-sm",
  {
    variants: {
      variant: {
        default: "bg-white",
        outline: "bg-transparent border-gray-200",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export function Card({ className, variant, ...props }) {
  return (
    <div className={cardVariants({ variant, className })} {...props} />
  );
}

export function CardHeader({ className, ...props }) {
  return (
    <div className={`flex flex-col space-y-1.5 p-6 ${className}`} {...props} />
  );
}

export function CardTitle({ className, ...props }) {
  return (
    <h3
      className={`text-2xl font-semibold leading-none tracking-tight ${className}`}
      {...props}
    />
  );
}

export function CardDescription({ className, ...props }) {
  return (
    <p
      className={`text-sm text-muted-foreground ${className}`}
      {...props}
    />
  );
}

export function CardContent({ className, ...props }) {
  return (
    <div className={`p-6 pt-0 ${className}`} {...props} />
  );
}

export function CardFooter({ className, ...props }) {
  return (
    <div className={`flex items-center p-6 pt-0 ${className}`} {...props} />
  );
}
