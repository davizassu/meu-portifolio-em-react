import type { TagColor } from "../types/portfolio";

interface TagProps {
  label: string;
  color?: TagColor;
}

export default function Tag({ label, color = "pink" }: TagProps) {
  const colors: Record<TagColor, string> = {
    pink: "border-[#f0197d] text-[#f0197d] bg-[#f0197d]/10",
    purple: "border-[#7c3aed] text-[#a78bfa] bg-[#7c3aed]/10",
    blue: "border-[#3b82f6] text-[#93c5fd] bg-[#3b82f6]/10",
    cyan: "border-[#06b6d4] text-[#67e8f9] bg-[#06b6d4]/10",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-semibold tracking-wide ${colors[color]}`}
      style={{ fontFamily: "var(--font-body)" }}
    >
      {label}
    </span>
  );
}
