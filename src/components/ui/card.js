import React from "react";
export function Card({ children, ...props }) {
  return <div {...props} style={{ border: "1px solid #ccc", borderRadius: 8, padding: 16 }}>{children}</div>;
}
export function CardContent({ children }) {
  return <div>{children}</div>;
}
export function CardHeader({ children }) {
  return <div style={{ fontWeight: "bold", marginBottom: 8 }}>{children}</div>;
}
export function CardTitle({ children }) {
  return <div style={{ fontSize: 18 }}>{children}</div>;
}