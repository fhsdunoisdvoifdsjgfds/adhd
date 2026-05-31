import { cn } from "@/lib/utils";
import { Check } from "lucide-react";

interface PaginationProps {
  total: number;
  current: number; // 0-based
  answered: Record<number, number>;
}

export function Pagination({ total, current, answered }: PaginationProps) {
  return (
    <div className="flex items-center justify-center gap-2 py-4 overflow-x-auto px-4 max-w-full no-scrollbar">
      {Array.from({ length: total }).map((_, i) => {
        const isCurrent = i === current;
        const isAnswered = answered[i] !== undefined;

        return (
          <div
            key={i}
            className={cn(
              "w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium shrink-0 transition-colors",
              isCurrent
                ? "bg-primary text-white"
                : isAnswered
                ? "bg-primary/20 text-primary"
                : "border border-border text-muted-foreground"
            )}
          >
            {isAnswered && !isCurrent ? <Check className="w-3.5 h-3.5" /> : i + 1}
          </div>
        );
      })}
    </div>
  );
}
