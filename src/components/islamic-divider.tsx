import { cn } from "@/lib/utils";

interface IslamicDividerProps {
  tone?: "light" | "dark";
  align?: "center" | "left";
  className?: string;
}

export default function IslamicDivider({
  tone = "light",
  align = "center",
  className,
}: IslamicDividerProps) {
  const lineColor = tone === "dark" ? "bg-accent/55" : "bg-accent/60";
  const starStroke = tone === "dark" ? "#f3e6c1" : "#d4a12a";

  return (
    <div
      aria-hidden="true"
      className={cn(
        "flex items-center gap-3",
        align === "center" ? "justify-center" : "justify-start",
        className
      )}
    >
      <span className={cn("h-px w-10 sm:w-14", lineColor)} />
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        className="shrink-0"
      >
        <rect
          x="5.5"
          y="5.5"
          width="13"
          height="13"
          stroke={starStroke}
          strokeWidth="1.5"
        />
        <rect
          x="5.5"
          y="5.5"
          width="13"
          height="13"
          transform="rotate(45 12 12)"
          stroke={starStroke}
          strokeWidth="1.5"
        />
        <circle cx="12" cy="12" r="2" fill={starStroke} />
      </svg>
      <span className={cn("h-px w-10 sm:w-14", lineColor)} />
    </div>
  );
}
