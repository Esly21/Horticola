import React, { useState } from "react";
export function DropdownMenu({ label, children }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ position: "relative", display: "inline-block" }}>
      <button onClick={() => setOpen(!open)}>{label}</button>
      {open && (
        <div style={{
          position: "absolute", top: "100%", left: 0, background: "#fff",
          border: "1px solid #ccc", borderRadius: 4, minWidth: 120, zIndex: 10
        }}>
          {children}
        </div>
      )}
    </div>
  );
}