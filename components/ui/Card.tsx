import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  variant?: "default" | "dark";
}

export function Card({ children, className = "", variant = "default" }: CardProps) {
  const baseStyles = "border-4 border-deep-navy rounded-md shadow-neubrutalist transition-all duration-200";
  
  const variants = {
    default: "bg-blue-50 dark:bg-dark-bg",
    dark: "bg-deep-navy text-white",
  };

  return (
    <div className={`${baseStyles} ${variants[variant]} ${className}`}>
      {children}
    </div>
  );
}

interface CardHeaderProps {
  children: ReactNode;
  className?: string;
}

export function CardHeader({ children, className = "" }: CardHeaderProps) {
  return (
    <div className={`bg-deep-navy text-white px-6 py-4 rounded-t-sm ${className}`}>
      {children}
    </div>
  );
}

interface CardContentProps {
  children: ReactNode;
  className?: string;
}

export function CardContent({ children, className = "" }: CardContentProps) {
  return <div className={`p-6 ${className}`}>{children}</div>;
}

interface CardTitleProps {
  children: ReactNode;
  className?: string;
  number?: string;
}

export function CardTitle({ children, className = "", number }: CardTitleProps) {
  return (
    <h3 className={`font-black text-lg flex items-center gap-2 ${className}`}>
      {number && (
        <span className="bg-sky-blue text-deep-navy w-8 h-8 rounded-md flex items-center justify-center text-sm">
          {number}
        </span>
      )}
      {children}
    </h3>
  );
}
