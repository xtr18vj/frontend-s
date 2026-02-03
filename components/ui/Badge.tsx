interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "success" | "warning" | "danger" | "info";
  className?: string;
}

export function Badge({ children, variant = "default", className = "" }: BadgeProps) {
  const variants = {
    default: "bg-blue-100 text-blue-700",
    success: "bg-green-100 text-green-700",
    warning: "bg-yellow-100 text-yellow-700",
    danger: "bg-red-100 text-red-700",
    info: "bg-sky-blue/30 text-deep-navy dark:text-light-text",
  };

  return (
    <span
      className={`inline-block px-2 py-1 rounded-md text-xs font-bold ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
