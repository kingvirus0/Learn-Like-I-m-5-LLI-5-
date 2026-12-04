import React from "react";
import { Play, Mic, Headphones, Code, TrendingUp, Mail, Shield } from "lucide-react";

export function HackdayStudio() {
  return (
    <section className="rounded-lg bg-card p-6">
      <h2 className="font-display font-semibold mb-4">Hackday Studio</h2>
      <p className="text-sm text-muted/60 mb-4">Built-in hackathon pitch & demo helper</p>
      <div className="space-y-4">
        <div>
          <h3 className="font-medium mb-2">Generate Demo Pitch</h3>
          <p className="text-muted/60 small">
            Creates a 2-minute demo summary from the current lesson flow
          </p>
          <button className="w-full rounded-lg bg-primary py-2 text-sm font-medium text-white transition-colors" aria-label="Generate pitch">
            Generate Pitch
          </button>
        </div>
        <div>
          <h3 className="font-medium mb-2">Demo Script</h3>
          <p className="text-muted/60 small">
            1. Start with preset demo 2. Upload textbook photo 3. Switch vibes 4. Play mini-game 5. Export recording
          </p>
        </div>
        <div>
          <h3 className="font-medium mb-2">Share to DEV</h3>
          <p className="text-muted/60 small">
            Publish your learning journey as a DEV article
          </p>
          <button className="w-full rounded-lg bg-muted py-2 text-xs font-medium transition-colors hover:bg-muted/80" aria-label="Share to DEV">
            Share Article
          </button>
        </div>
      </div>
    </section>
  );
}
