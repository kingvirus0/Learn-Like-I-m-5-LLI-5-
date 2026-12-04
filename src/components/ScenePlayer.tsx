import React from "react";

interface Scene {
  id: string;
  headline: string;
  sentences: string[];
  anchorWords?: string[];
  readAloud?: string;
}

interface ScenePlayerProps {
  lessons: any[];
  currentIndex: number;
  setCurrentIndex: React.Dispatch<React.SetStateAction<number>>;
  vibe: string;
  onClarify: () => void;
}

export function ScenePlayer({ lessons, currentIndex, setCurrentIndex, vibe, onClarify }: ScenePlayerProps) {
  const [currentScene, setCurrentScene] = React.useState<Scene | null>(null);
  const [isReading, setIsReading] = React.useState(false);

  React.useEffect(() => {
    if (lessons.length > 0 && currentIndex < lessons.length) {
      const lesson = lessons[currentIndex];
      const sentences = vibe !== "visual" ? (lesson.content || []) : [lesson.headline || ""];
      const anchorWords = vibe !== "visual" 
        ? (lesson.anchorWords || (sentences[0]?.split(" ").filter((w: string) => w.length > 3) || [])) 
        : [];
      setCurrentScene({
        id: lesson.id || `${currentIndex}`,
        headline: lesson.headline || "Lesson concept",
        sentences,
        anchorWords,
        readAloud: lesson.summary || (sentences[0] || ""),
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
    setShowClarify(true);
    onClarify();
  };

  const [showClarify, setShowClarify] = React.useState(false);

  return (
    <div className="p-6 border rounded-md mb-4">
      {currentScene && (
        <div>
          <h3 className="font-bold">{currentScene.headline}</h3>
          <p className="text-lg leading-relaxed">{currentScene.sentences[0] || ""}</p>
          <div className="mt-4">
            <button onClick={prevLesson} disabled={currentIndex <= 0} className="mr-2 p-1 rounded border">
              Prev
            </button>
            <button onClick={nextLesson} disabled={currentIndex >= lessons.length - 1} className="p-1 rounded border">
              Next
            </button>
            <button onClick={() => setShowClarify(true)} className="mt-2 p-2 rounded border">Explain Simpler</button>
          </div>
        </div>
      )}
    </div>
  );
}
