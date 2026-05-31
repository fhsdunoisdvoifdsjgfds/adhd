import { cn } from "@/lib/utils";

interface PaginationProps {
  total: number;
  current: number;
  answered: Record<number, number>;
}

export function Pagination({ total, current, answered }: PaginationProps) {
  return (
    <div className="flex items-center justify-center gap-1 py-3 px-4 flex-wrap">
      {Array.from({ length: total }).map((_, i) => {
        const isCurrent = i === current;
        const isAnswered = answered[i] !== undefined;

        return (
          <div
            key={i}
            className={cn(
              "rounded-full shrink-0 transition-all duration-200",
              isCurrent
                ? "w-3 h-3 bg-primary"
                : isAnswered
                ? "w-2.5 h-2.5 bg-primary/40"
                : "w-2.5 h-2.5 border border-border bg-transparent"
            )}
          />
        );
      })}
    </div>
  );
}
