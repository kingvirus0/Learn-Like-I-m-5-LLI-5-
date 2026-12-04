import React from "react";

interface Scene {
  id: string;
  headline: string;
  sentences: string[];
}

interface SimpleSceneProps {
  lessons: any[];
  currentIndex: number;
  setCurrentIndex: React.Dispatch<React.SetStateAction<number>>;
  vibe: string;
  onClarify: () => void;
}

export function SimpleScene({ lessons, currentIndex, setCurrentIndex, vibe, onClarify }: SimpleSceneProps) {
  const [showClarify, setShowClarify] = React.useState(false);

  React.useEffect(() => {
    if (lessons.length > 0 && currentIndex < lessons.length) {
      const lesson = lessons[currentIndex];
      // Simple scene transformation
    }
  }, [lessons, currentIndex, vibe]);

  const prevLesson = () => {
    if (currentIndex > 0) setCurrentIndex(currentIndex - 1);
  };

  const nextLesson = () => {
    if (currentIndex < lessons.length - 1) setCurrentIndex(currentIndex + 1);
  };

  return (
    <div className="p-6 border rounded-md mb-4">
      <h3 className="font-bold">{lessons[currentIndex]?.headline || "Lesson"}</h3>
      <p>{lessons[currentIndex]?.sentences?.[0] || "No content yet"}</p>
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
  );
}
