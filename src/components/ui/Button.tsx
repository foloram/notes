import { ReactNode } from "react";

type ButtonProps = {
  children: ReactNode;
  variant?: "primary" | "secondary";
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
};

export default function Button({
  children,
  variant = "primary",
  type = "button",
  onClick,
}: ButtonProps) {
  const baseStyles =
    "flex h-12 w-full items-center justify-center gap-3 rounded-xl text-sm font-medium transition";

  const variants = {
    primary: "border border-border bg-card shadow-soft hover:bg-muted",
    secondary:
      "bg-primary text-primary-foreground shadow-elegant hover:opacity-90",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]}`}
    >
      {children}
    </button>
  );
}
