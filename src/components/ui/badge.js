import React from "react";
export function Badge({ children, color = "#888" }) {
  return <span style={{ background: color, borderRadius: 4, padding: "2px 8px", color: "#fff" }}>{children}</span>;
}