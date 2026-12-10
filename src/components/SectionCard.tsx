import type { ReactNode } from "react";

interface SectionCardProps {
  children: ReactNode;
  className?: string;
}

export default function SectionCard({
  children,
  className = "",
}: SectionCardProps) {
  return (
    <div
      className={`rounded-2xl border border-white/8 p-5 sm:p-6 bg-[#16161c] ${className}`}
    >
      {children}
    </div>
  );
}
