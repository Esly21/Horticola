import React from "react";
export function Switch({ checked, onChange, ...props }) {
  return (
    <input
      type="checkbox"
      checked={checked}
      onChange={onChange}
      {...props}
      style={{ width: 40, height: 20 }}
    />
  );
}