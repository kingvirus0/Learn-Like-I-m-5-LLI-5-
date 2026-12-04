import React from "react";

interface LessonIntroProps {
  vibe: "child" | "teen" | "visual";
  onVibeChange: (vibe: "child" | "teen" | "visual") => void;
  transformLesson: (text: string, type: "text" | "photo" | "pdf", vibe: "child" | "teen" | "visual") => void;
}

export function LessonIntro({ vibe, onVibeChange, transformLesson }: LessonIntroProps) {
  const presets = {
    "How Photosynthesis Works": `Photosynthesis is the process by which plants use sunlight, water, and carbon dioxide to create oxygen and energy in the form of sugar.`,
    "How HTTP Requests Work": `When you type a web address and press Enter, your browser sends an HTTP request to a server. The server processes the request and sends back an HTTP response with the webpage data.`,
    "How a Bill Becomes a Law": `A bill starts in the legislature, gets voted on, and if passed, goes to the executive for signature. Once signed, it becomes law.`,
  };

  return (
    <section className="rounded-lg bg-card p-6">
      <h2 className="font-display font-semibold mb-4">Welcome to FocusQuest</h2>
      <p className="text-muted/60 mb-6">
        Transform dense text into calm, one-idea-at-a-time visual lessons and gentle games.
      </p>
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div>
          <h3 className="font-medium mb-2">Try a Sample</h3>
          <p className="text-sm text-muted/60">
            Start with a preset lesson to see how it works.
          </p>
          <select
            className="rounded-lg border-line p-2 focus:outline-none focus:border-primary w-full"
            onChange={(e) => {
              const text = presets[e.target.value as keyof typeof presets];
              if (text) transformLesson(text, "text", vibe);
            }}
          >
            <option value="">-- Select a preset --</option>
            {Object.entries(presets).map(([name]) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <h3 className="font-medium mb-2">Or Upload</h3>
          <p className="text-sm text-muted/60">
            Upload a photo of textbook pages or PDF files.
          </p>
          <input
            type="file"
            accept="image/*, application/pdf"
            className="w-full rounded-lg border-line p-2 cursor-pointer"
            onChange={(e) => {
              if (e.target?.files?.[0]) {
                const file = e.target.files[0];
                const reader = new FileReader();
                reader.onload = (e) => {
                  const text = e.target?.result ? e.target.result.toString() : "";
                  transformLesson(text, "photo", vibe);
                };
                reader.readAsText(file);
              }
            }}
          />
        </div>
      </div>
      <div className="grid grid-cols-3 gap-3 mb-6">
        <button
          onClick={() => onVibeChange("child")}
          className={`rounded-lg px-3 py-2 text-xs font-medium ${
            vibe === "child" ? "bg-primary text-primary" : "text-soft"
          }`}
          aria-checked={vibe === "child"}
        >
          Child
        </button>
        <button
          onClick={() => onVibeChange("teen")}
          className={`rounded-lg px-3 py-2 text-xs font-medium ${
            vibe === "teen" ? "bg-primary text-primary" : "text-soft"}
          `}
          aria-checked={vibe === "teen"}
        >
          Teen
        </button>
        <button
          onClick={() => onVibeChange("visual")}
          className={`rounded-lg px-3 py-2 text-xs font-medium ${
            vibe === "visual" ? "bg-primary text-primary" : "text-soft"}
          `}
          aria-checked={vibe === "visual"}
        >
          Visual
        </button>
      </div>
      <div className="mt-6 pt-6 border-t border-line">
        <h3 className="font-medium mb-2">How It Works</h3>
        <ol className="list-decimal space-y-2 text-sm">
          <li>Paste text, upload photo/PDF, or try a preset</li>
          <li>Gemini transforms it into short scene cards</li>
          <li>Read one idea at a time, self-paced</li>
          <li>Use vibe switcher for different styles</li>
          <li>Play mini-games to reinforce learning</li>
        </ol>
      </div>
    </section>
  );
}
