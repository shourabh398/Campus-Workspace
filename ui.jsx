import { forwardRef } from "react";

// ShadCN/ui-inspired reusable primitives (Button, Card, Input and Alert).
export function Button({ variant = "primary", className = "", ...props }) {
  return <button className={`btn btn-${variant} ${className}`} {...props} />;
}

export function Card({ className = "", children }) {
  return <section className={`card ${className}`}>{children}</section>;
}

export const Input = forwardRef(function Input({ className = "", ...props }, ref) {
  return <input ref={ref} className={`input ${className}`} {...props} />;
});

export function Alert({ type = "info", children }) {
  return <div role="status" className={`alert alert-${type}`}>{children}</div>;
}
