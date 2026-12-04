import React, { useState, useEffect, useRef } from "react";
import { LessonIntro } from "./LessonIntro";
import { SimpleScene } from "./SimpleScene";
import { MiniGameDeck } from "./MiniGameDeck";
import { HackdayStudio } from "./HackdayStudio";
import { Vibes } from "./Vibes";
import { AppearanceButton } from "./Appearance";
import { Icon } from "./Icon";

export function App() {
  const [inputType, setInputType] = useState<"text" | "photo" | "pdf">("text");
  const [lessons, setLessons] = useState<any[]>([]);
  const [currentLessonIndex, setCurrentLessonIndex] = useState(0);
  const [vibe, setVibe] = useState<"child" | "teen" | "visual">("child");
  const [showClarify, setShowClarify] = useState(false);
  const [clarificationText, setClarificationText] = useState<string>("");
  const [showGames, setShowGames] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const transformLesson = async (input: string, type: "text" | "photo" | "pdf", vibe: "child" | "teen" | "visual") => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await fetch("/api/lesson/transform", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: input, type, vibe }),
      });
      const data = await result.json();
      setLessons(data.scenes || []);
      setCurrentLessonIndex(0);
      setShowGames(data.games ? true : false);
      setShowClarify(false);
    } catch (e) {
      setError("Failed to transform lesson. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const clarifyLesson = async (scene: any) => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await fetch("/api/lesson/clarify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ scene }),
      });
      const data = await result.json();
      setShowClarify(true);
      setClarificationText(data.clarification || "Here's a simpler explanation:");
    } catch (e) {
      setError("Failed to clarify. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const uploadPhoto = async (file: File) => {
    setIsLoading(true);
    setError(null);
    const formData = new FormData();
    formData.append("image", file);
    formData.append("vibe", vibe);
    try {
      const result = await fetch("/api/lesson/transform", {
        method: "POST",
        headers: { "Accept": "application/json" },
        body: formData,
      });
      const data = await result.json();
      setLessons(data.scenes || []);
      setCurrentLessonIndex(0);
      setShowGames(data.games ? true : false);
      setShowClarify(false);
    } catch (e) {
      setError("Failed to process image. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const presetLessons: Record<string, string> = {
    "How Photosynthesis Works": `Photosynthesis is the process by which plants use sunlight, water, and carbon dioxide to create oxygen and energy in the form of sugar.`,
    "How HTTP Requests Work": `When you type a web address and press Enter, your browser sends an HTTP request to a server. The server processes the request and sends back an HTTP response with the webpage data.`,
    "How a Bill Becomes a Law": `A bill starts in the legislature, gets voted on, and if passed, goes to the executive for signature. Once signed, it becomes law.`,
  };

  return (
    <div className="min-h-screen bg-background font-inter">
      <header className="border-b border-line bg-card/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Icon name="sun" />
            <h1 className="text-xl font-display font-bold">FocusQuest</h1>
            <p className="text-sm text-muted">Learn Like I'm 5</p>
          </div>
          <AppearanceButton />
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6">
        <section className="mb-8 rounded-lg bg-card p-6">
          <h2 className="font-display font-semibold mb-4">Sample Presets</h2>
          <div className="grid grid-cols-2 gap-4">
            {Object.entries(presetLessons).map(([name, text]) => (
              <button
                key={name}
                onClick={() => transformLesson(text, "text", vibe)}
                className="group rounded-lg border-line hover:bg-primary/5 transition-colors flex items-center gap-3 py-3 px-4 text-left"
              >
                <div className="h-10 w-10 rounded-md bg-primary/10 flex items-center justify-center shrink-0">
                  <Icon name="sparkles" />
                </div>
                <div>
                  <span className="font-medium group-hover:text-primary transition-colors">{name}</span>
                  <span className="text-xs text-muted/70">{text.substring(0, 40)}...</span>
                </div>
              </button>
            ))}
          </div>
        </section>

        <section className="mb-8 rounded-lg bg-card p-6">
          <h2 className="font-display font-semibold mb-4">Start Learning</h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Paste text</label>
              <textarea
                className="w-full rounded-lg border-line p-3 focus:outline-none focus:border-primary transition-colors"
                rows={3}
                placeholder="Paste dense text or notes here..."
                onChange={(e) => 
                  e.target.value.trim() && transformLesson(e.target.value, "text", vibe)
                }
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Upload photo or PDF</label>
              <input
                type="file"
                accept="image/*, application/pdf"
                className="w-full rounded-lg border-line p-2 cursor-pointer"
                onChange={(e) => {
                  if (e.target?.files?.[0]) {
                    uploadPhoto(e.target.files[0]);
                  }
                }}
              />
            </div>
          </div>
          {Object.keys(presetLessons).length > 0 && (
            <div className="mt-4">
              <label className="text-xs text-muted mb-2">Or try a sample preset:</label>
              <select className="rounded-lg border-line p-2 focus:outline-none focus:border-primary w-full">
                <option value="">-- Select a preset --</option>
                {Object.entries(presetLessons).map(([name]) => (
                  <option key={name} value={name}>
                    {name}
                  </option>
                ))}
              </select>
            </div>
          )}
        </section>

        <Vibes setVibe={setVibe} selectedVibe={vibe} />

        {showGames || lessons.length > 0 && <SimpleScene 
          lessons={lessons} 
          currentIndex={currentLessonIndex} 
          setCurrentIndex={setCurrentLessonIndex} 
          vibe="child" 
          onClarify={() => clarifyLesson(null)} 
        />}

        {showGames && <MiniGameDeck />}
        <HackdayStudio />
      </main>
    </div>
  );
}
