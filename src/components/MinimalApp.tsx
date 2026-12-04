import React from "react";
import { AppearanceButton } from "./Appearance";

export function MinimalApp() {
  return (
    <div>
      <header className="border-b bg-card/80 p-4">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-bold">FocusQuest</h1>
          <AppearanceButton />
        </div>
      </header>
      <main className="p-6">
        <h2>Learn Like I'm 5</h2>
        <p>Transform dense text into calm, one-idea-at-a-time visual lessons and gentle games.</p>
      </main>
    </div>
  );
}
