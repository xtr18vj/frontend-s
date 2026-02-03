interface AvatarProps {
  initials: string;
  color?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function Avatar({
  initials,
  color = "bg-sky-blue",
  size = "md",
  className = "",
}: AvatarProps) {
  const sizes = {
    sm: "w-8 h-8 text-sm",
    md: "w-12 h-12 text-lg",
    lg: "w-16 h-16 text-xl",
  };

  return (
    <div
      className={`${color} ${sizes[size]} rounded-full flex items-center justify-center font-black text-deep-navy border-2 border-deep-navy ${className}`}
    >
      {initials}
    </div>
  );
}
