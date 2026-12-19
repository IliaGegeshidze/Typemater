import type { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary";
}

const variants = {
  primary: "bg-brand text-white hover:bg-brand-light",
  secondary: "bg-mist text-navy hover:bg-navy hover:text-white",
} as const;

export default function Button({
  variant = "primary",
  type = "button",
  className = "",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex h-12 cursor-pointer items-center justify-center rounded px-8 text-xs font-bold uppercase tracking-[0.1em] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy ${variants[variant]} ${className}`}
      {...props}
    />
  );
}
