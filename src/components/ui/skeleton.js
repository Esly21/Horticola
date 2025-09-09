import React from "react";
export function Skeleton({ width = "100%", height = 20 }) {
  return (
    <div
      style={{
        background: "#eee",
        borderRadius: 4,
        width,
        height,
        margin: "4px 0",
        animation: "pulse 1.5s infinite"
      }}
    />
  );
}