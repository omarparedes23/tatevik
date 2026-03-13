import { cn } from "@/lib/utils";

interface GoldDividerProps {
  className?: string;
  center?:    boolean;
}

export default function GoldDivider({ className, center }: GoldDividerProps) {
  return (
    <div className={cn("flex items-center gap-3 my-8", center && "justify-center", className)}>
      <span className="w-8 h-px bg-gold" />
      <svg
        width="10"
        height="10"
        viewBox="0 0 10 10"
        className="text-gold flex-shrink-0"
        aria-hidden="true"
      >
        <polygon points="5,0 10,5 5,10 0,5" fill="currentColor" opacity="0.7" />
      </svg>
      <span className="w-8 h-px bg-gold" />
    </div>
  );
}
