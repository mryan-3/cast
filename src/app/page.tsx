"use client";

import { useState } from "react";
import { LandingView } from "@/components/landing-view";
import { LoadingView } from "@/components/loading-view";
import { ResultsView } from "@/components/results-view";
import { CastingBrief } from "@/types/brief";
import { AnimatePresence } from "framer-motion";

type AppState = "input" | "loading" | "results";

export default function Home() {
  const [appState, setAppState] = useState<AppState>("input");
  const [brief, setBrief] = useState<CastingBrief | null>(null);

  const handleCast = async (situation: string) => {
    setAppState("loading");

    try {
      const briefRes = await fetch("/api/generate-brief", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ situation }),
      });

      if (!briefRes.ok) {
        const textErr = await briefRes.text();
        console.error("Brief API Error:", briefRes.status, textErr);
        throw new Error(`API Error: ${briefRes.status}`);
      }

      const briefData = await briefRes.json();

      if (!briefData.success) throw new Error(briefData.error);

      setBrief(briefData.brief);

      setAppState("results");
    } catch (error) {
      console.error(error);
      setAppState("input");
      alert("Failed to generate casting brief. Please try again.");
    }
  };

  return (
    <main className="min-h-screen flex flex-col items-center">
      <AnimatePresence mode="wait">
        {appState === "input" && (
          <LandingView key="landing" onSubmit={handleCast} isLoading={false} />
        )}
        {appState === "loading" && <LoadingView key="loading" />}
        {appState === "results" && brief && (
          <ResultsView key="results" brief={brief} />
        )}
      </AnimatePresence>
    </main>
  );
}
