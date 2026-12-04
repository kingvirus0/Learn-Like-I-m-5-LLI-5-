import React from "react";

interface VibesProps {
  setVibe: React.Dispatch<React.SetStateAction<"child" | "teen" | "visual">>;
  selectedVibe: "child" | "teen" | "visual";
}

const vibeOptions = [
  { id: "child" as const, name: "Explain Like I'm 5", svg: '<svg width="16" height="16" viewBox="0 0 24 24"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/></svg>', description: "Simple language, short sentences" },
  { id: "teen" as const, name: "Gaming/Food Analogy", svg: '<svg width="16" height="16" viewBox="0 0 24 24"><path d="M13 2L3 14h9l-1 7 9-5 9 5 9-5 9 5h9l-1-7z"/></svg>', description: "Relatable analogies with gaming/food themes" },
  { id: "visual" as const, name: "Visual Steps Only", svg: '<svg width="16" height="16" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/></svg>', description: "Minimal text, maximum diagrams" },
] as const;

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
              {option.svg}
            </div>
            <span className="font-medium">{option.name}</span>
            <span className="text-xs text-muted/60">{option.description}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
