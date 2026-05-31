import { X, Brain } from "lucide-react";
import { Button } from "@/components/ui/button";

interface HeaderProps {
  onClose: () => void;
}

export function Header({ onClose }: HeaderProps) {
  return (
    <header className="flex items-center justify-between p-4 bg-transparent">
      <div className="flex items-center gap-2">
        <Brain className="w-5 h-5 text-primary" />
        <span className="font-semibold text-foreground">ADHD Test</span>
      </div>
      <Button variant="ghost" size="icon" onClick={onClose} className="rounded-full" data-testid="button-close">
        <X className="w-5 h-5" />
      </Button>
    </header>
  );
}
