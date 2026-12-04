import "./styles/globals.css";
import React from "react";
import ReactDOM from "react-dom/client";
import { Create } from "@google/genai";
import { App } from "./components/App";

const genai = new Create({ apiKey: import.meta.env.VITE_GEMINI_API_KEY });

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
