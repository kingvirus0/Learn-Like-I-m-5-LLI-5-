import React from "react";

interface MiniGameProps {
  vibe?: "child" | "teen" | "visual";
}

export function MiniGameDeck({ vibe }: MiniGameProps) {
  const gamesOrder = ["Step 1: Add sun", "Step 2: Add water", "Step 3: Grow plant", "Step 4: See flower"];
  const gamesMatch = ["Sun → Plant", "Water → Roots", "Photo → Oxygen", "CO2 → Air"];
  const gamesPredict = ["More leaves will grow", "The plant will bloom", "Seeds form"];

  const [score, setScore] = React.useState(0);
  const [streak, setStreak] = React.useState(0);

  const handleComplete = () => {
    setScore(prev => Math.min(prev + 10, 100));
    setStreak(prev => prev + 1);
  };

  const handleReset = () => {
    setScore(0);
    setStreak(0);
  };

  return (
    <section className="rounded-lg bg-card p-6">
      <h2 className="font-display font-semibold mb-6">Mini-Games</h2>
      <p className="text-sm text-muted/60 mb-6">Gentle games with no timers</p>
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div>
          <h3>Order the Steps</h3>
          <p className="text-muted/60 mb-4">Tap steps in order</p>
          <div>
            <div className="flex items-center gap-2 rounded p-1 border-line hover:bg-primary/5 transition-colors" key="1">
              <span className="w-4 h-4 rounded-md bg-primary/10 text-primary flex items-center justify-center">1</span>
              <span className="flex-1">Step 1: Add sun</span>
              <svg className="h-3 w-3 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6"/>
              </svg>
            </div>
            <div className="flex items-center gap-2 rounded p-1 border-line hover:bg-primary/5 transition-colors" key="2">
              <span className="w-4 h-4 rounded-md bg-primary/10 text-primary flex items-center justify-center">2</span>
              <span className="flex-1">Step 2: Add water</span>
              <svg className="h-3 w-3 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6"/>
              </svg>
            </div>
            <div className="flex items-center gap-2 rounded p-1 border-line hover:bg-primary/5 transition-colors" key="3">
              <span className="w-4 h-4 rounded-md bg-primary/10 text-primary flex items-center justify-center">3</span>
              <span className="flex-1">Step 3: Grow plant</span>
              <svg className="h-3 w-3 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6"/>
              </svg>
            </div>
            <div className="flex items-center gap-2 rounded p-1 border-line hover:bg-primary/5 transition-colors" key="4">
              <span className="w-4 h-4 rounded-md bg-primary/10 text-primary flex items-center justify-center">4</span>
              <span className="flex-1">Step 4: See flower</span>
              <svg className="h-3 w-3 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6"/>
              </svg>
            </div>
          </div>
        </div>
        <div>
          <h3>Real-World Match</h3>
          <p className="text-muted/60 mb-4">Match concepts</p>
          <div>
            <div className="flex items-center gap-2 rounded p-1 border-line hover:bg-primary/5 transition-colors" key="1">
              <span className="w-4 h-4 rounded-md bg-primary/10 text-primary flex items-center justify-center">A</span>
              <span className="flex-1">Sun → Plant</span>
              <svg className="h-3 w-3 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6"/>
              </svg>
            </div>
            <div className="flex items-center gap-2 rounded p-1 border-line hover:bg-primary/5 transition-colors" key="2">
              <span className="w-4 h-4 rounded-md bg-primary/10 text-primary flex items-center justify-center">B</span>
              <span className="flex-1">Water → Roots</span>
              <svg className="h-3 w-3 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6"/>
              </svg>
            </div>
            <div className="flex items-center gap-2 rounded p-1 border-line hover:bg-primary/5 transition-colors" key="3">
              <span className="w-4 h-4 rounded-md bg-primary/10 text-primary flex items-center justify-center">C</span>
              <span className="flex-1">Photo → Oxygen</span>
              <svg className="h-3 w-3 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6"/>
              </svg>
            </div>
            <div className="flex items-center gap-2 rounded p-1 border-line hover:bg-primary/5 transition-colors" key="4">
              <span className="w-4 h-4 rounded-md bg-primary/10 text-primary flex items-center justify-center">D</span>
              <span className="flex-1">CO2 → Air</span>
              <svg className="h-3 w-3 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6"/>
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div>
        <h3>Predict Next</h3>
        <p className="text-muted/60 mb-4">What happens next?</p>
        <div>
          <div className="flex items-center gap-2 rounded p-1 border-line hover:bg-primary/5 transition-colors" key="1">
            <span className="w-4 h-4 rounded-md bg-primary/10 text-primary flex items-center justify-center">1</span>
            <span className="flex-1">More leaves will grow</span>
            <svg className="h-3 w-3 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6"/>
            </svg>
          </div>
          <div className="flex items-center gap-2 rounded p-1 border-line hover:bg-primary/5 transition-colors" key="2">
            <span className="w-4 h-4 rounded-md bg-primary/10 text-primary flex items-center justify-center">2</span>
            <span className="flex-1">The plant will bloom</span>
            <svg className="h-3 w-3 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6"/>
            </svg>
          </div>
          <div className="flex items-center gap-2 rounded p-1 border-line hover:bg-primary/5 transition-colors" key="3">
            <span className="w-4 h-4 rounded-md bg-primary/10 text-primary flex items-center justify-center">3</span>
            <span className="flex-1">Seeds will form</span>
            <svg className="h-3 w-3 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6"/>
            </svg>
          </div>
        </div>
      </div>
      <div className="mt-8 pt-8 border-t border-line flex flex-col gap-2">
        <p className="text-sm text-muted">Streak: <span className="font-medium">{streak}</span> games</p>
        <p className="text-sm text-muted">Score: <span className="font-medium">{score}%</span></p>
        <button onClick={handleReset} className="mt-2 rounded-lg bg-muted py-2 text-xs font-medium transition-colors">
          Reset
        </button>
      </div>
    </section>
  );
}
