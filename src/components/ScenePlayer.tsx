import React from "react";
import { Play, Pause, SkipNext, SkipPrevious, Redo, RefreshCcw, TrendingUp, Info, Shield } from "lucide-react";

interface Scene {
  id: string;
  headline: string;
  sentences: string[];
  anchorWords: string[];
  icon: string;
  readAloud?: string;
}

interface ScenePlayerProps {
  lessons: any[];
  currentIndex: number;
  setCurrentIndex: React.Dispatch<React.SetStateAction<number>>;
  vibe: "child" | "teen" | "visual";
  onClarify: (scene: any) => void;
  showGames: boolean;
}

export function ScenePlayer({ lessons, currentIndex, setCurrentIndex, vibe, onClarify, showGames }: ScenePlayerProps) {
  const [currentScene, setCurrentScene] = React.useState<Scene | null>(null);
  const [isReading, setIsReading] = React.useState(false);

  React.useEffect(() => {
    if (lessons.length > 0 && currentIndex < lessons.length) {
      const lesson = lessons[currentIndex];
      const sentences = vibe !== "visual" ? (lesson.content || []) : [lesson.headline || ""];
      const anchorWords = vibe !== "visual" ? (sentences[0]?.split(" ")?.filter(w => w.length > 3) || []) : [];
      setCurrentScene({
        id: lesson.id || `${currentIndex}`,
        headline: lesson.headline || "Lesson concept",
        sentences,
        anchorWords,
        icon: vibe === "child" ? "Sun" : vibe === "teen" ? "MoonStars" : "LayoutGrid",
        readAloud: lesson.summary || sentences[0],
      });
    }
  }, [lessons, currentIndex, vibe]);

  const prevLesson = () => {
    if (currentIndex > 0) setCurrentIndex(currentIndex - 1);
  };

  const nextLesson = () => {
    if (currentIndex < lessons.length - 1) setCurrentIndex(currentIndex + 1);
  };

  const toggleReadAloud = () => {
    setIsReading(prev => !prev);
    if (isReading && currentScene?.readAloud) {
      const utterance = new SpeechSynthesisUtterance(currentScene.readAloud);
      utterance.rate = 0.8;
      utterance.pitch = 1;
      speechSynthesis.speak(utterance);
    }
  };

  const clarifyScene = () => {
    if (currentScene) onClarify(currentScene);
  };

  return (
    <div className="space-y-4">
      {currentScene && (
        <div className="rounded-xl p-6 border border-line min-h-[350px]">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-bold">{currentScene.headline}</h2>
            <div className="flex items-center gap-2">
              <button onClick={prevLesson} disabled={currentIndex <= 0} className="p-1 rounded hover:bg-primary/5 transition-colors">
                <SkipPrevious />
              </button>
              <button onClick={nextLesson} disabled={currentIndex >= lessons.length - 1} className="p-1 rounded hover:bg-primary/5 transition-colors">
                <SkipNext />
              </button>
            </div>
          </div>

          <p className="text-lg leading-relaxed">{currentScene.sentences[0] || ""}</p>

          <button
            onClick={toggleReadAloud}
            className="mt-4 w-full rounded-lg border-primary py-2 text-center text-sm font-medium transition-colors"
            aria-label="Read aloud"
          >
            {isReading ? "Stop" : "Read Aloud"}
          </button>

          <button
            onClick={clarifyScene}
            className="mt-4 w-full rounded-lg bg-primary/10 py-2 text-sm font-medium text-primary transition-colors"
            aria-label="Explain simpler"
          >
            Explain Simpler
          </button>
        </div>
      )}

      {showGames && <div>Mini-games placeholder</div>}
    </div>
  );
}
