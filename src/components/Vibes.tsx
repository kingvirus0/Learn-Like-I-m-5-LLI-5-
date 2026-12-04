import React from "react";
import { Sun, MoonStars, Zap, LayoutGrid } from "lucide-react";

interface VibesProps {
  setVibe: React.Dispatch<React.SetStateAction<"child" | "teen" | "visual">>;
  selectedVibe: "child" | "teen" | "visual";
}

const vibeOptions = [
  { id: "child", name: "Explain Like I'm 5", icon: "Sun", description: "Simple language, short sentences" },
  { id: "teen", name: "Gaming/Food Analogy", icon: "Zap", description: "Relatable analogies with gaming/food themes" },
  { id: "visual", name: "Visual Steps Only", icon: "LayoutGrid", description: "Minimal text, maximum diagrams" },
];

export function Vibes({ setVibe, selectedVibe }: VibesProps) {
  return (
    <section className="rounded-lg bg-card p-6">
      <h2 className="font-display font-semibold mb-4">Vibe Switcher</h2>
      <p className="text-sm text-muted/60 mb-6">Re-explain the same lesson in different styles:</p>
      <div className="grid grid-cols-3 gap-3">
        {vibeOptions.map((option) => (
          <button
            key={option.id}
            type="button"
            role="radio"
            aria-checked={selectedVibe === option.id}
            onClick={() => setVibe(option.id)}
            className={`rounded-lg border ${
              selectedVibe === option.id ? "border-primary bg-primary/5" : "border-line transition-colors"
            } py-4 flex flex-col items-center gap-2 text-left ${
              selectedVibe === option.id ? "bg-primary/5" : ""
            }`}
            style={{ minHeight: "120px", background: `var(--color-${selectedVibe})` }}
          >
            <div className="h-12 w-12 rounded-md flex items-center justify-center mb-2">
              {option.icon === "Sun" && <Sun className="h-6 w-6 text-primary" />}
              {option.icon === "MoonStars" && <MoonStars className="h-6 w-6 text-primary" />}
              {option.icon === "Zap" && <Zap className="h-6 w-6 text-primary" />}
              {option.icon === "LayoutGrid" && <LayoutGrid className="h-6 w-6 text-primary" />}
            </div>
            <span className="font-medium">{option.name}</span>
            <span className="text-xs text-muted/60">{option.description}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
