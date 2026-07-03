"use client";

import { useState, useEffect, use } from "react";
import ProgressRing from "@/components/ProgressRing";
import ProgressBar from "@/components/ProgressBar";

interface MeditationData {
  dayNumber: number;
  area: string;
  phase: string;
  phaseFocus: string;
  title: string;
  meditation: string;
  duration: string;
}

// Phase info for UI display
function getPhaseInfo(day: number): { emoji: string; color: string } {
  if (day <= 5) return { emoji: "🌱", color: "from-emerald-600/20 to-teal-600/20" };
  if (day <= 15) return { emoji: "🔥", color: "from-orange-600/20 to-amber-600/20" };
  if (day <= 25) return { emoji: "🌊", color: "from-blue-600/20 to-cyan-600/20" };
  return { emoji: "✨", color: "from-purple-600/20 to-pink-600/20" };
}

const areaLabels: Record<string, { label: string; icon: string }> = {
  health: { label: "בריאות", icon: "💚" },
  abundance: { label: "שפע", icon: "💰" },
  love: { label: "אהבה", icon: "💜" },
};

export default function DayPage({ params }: { params: Promise<{ dayNumber: string }> }) {
  const resolvedParams = use(params);
  const dayNumber = parseInt(resolvedParams.dayNumber) || 1;

  const [meditation, setMeditation] = useState<MeditationData | null>(null);
  const [loading, setLoading] = useState(true);
  const [isMeditating, setIsMeditating] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [area] = useState<string>("health"); // Default for POC; will come from user state

  useEffect(() => {
    async function fetchMeditation() {
      setLoading(true);
      try {
        const res = await fetch("/api/meditation", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ dayNumber, area }),
        });
        const data = await res.json();
        setMeditation(data);
      } catch (err) {
        console.error("Failed to fetch meditation:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchMeditation();
  }, [dayNumber, area]);

  const phaseInfo = getPhaseInfo(dayNumber);
  const areaInfo = areaLabels[area] || areaLabels.health;

  if (loading) {
    return (
      <main className="flex-1 flex flex-col items-center justify-center px-6 py-12 bg-spiritual min-h-screen">
        <div className="animate-breathe text-6xl mb-6">🧘</div>
        <p className="text-purple-300 text-lg">מכין את המדיטציה שלך...</p>
      </main>
    );
  }

  return (
    <main className="flex-1 flex flex-col min-h-screen bg-spiritual">
      {/* Header */}
      <header className="px-6 pt-8 pb-4">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <a
            href="/journey/day/1"
            className="text-gray-400 hover:text-white transition-colors text-sm"
          >
            ← חזרה
          </a>
          <div className="flex items-center gap-2 text-sm text-gray-400">
            <span>{areaInfo.icon}</span>
            <span>{areaInfo.label}</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex flex-col items-center px-6 py-8">
        <div className="max-w-2xl w-full">
          {/* Progress Section */}
          <div className="text-center mb-8">
            <ProgressRing currentDay={dayNumber} />
            <div className="mt-4">
              <h1 className="text-2xl font-bold text-glow">
                {meditation?.title || `יום ${dayNumber}`}
              </h1>
              <p className="text-gray-400 mt-1 flex items-center justify-center gap-2">
                <span>{phaseInfo.emoji}</span>
                <span>{meditation?.phase} — {meditation?.phaseFocus}</span>
              </p>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mb-8">
            <ProgressBar currentDay={dayNumber} />
          </div>

          {/* Meditation Card */}
          {!isMeditating && !completed && (
            <div className="glass-card p-8 text-center">
              <div className="text-5xl mb-4 animate-float">🧘</div>
              <h2 className="text-xl font-bold mb-2">המדיטציה של היום</h2>
              <p className="text-gray-400 mb-2">
                {meditation?.duration} • מדיטציה מונחית
              </p>
              <p className="text-gray-500 text-sm mb-6">
                מצא מקום שקט, שב בנוח, וכשאתה מוכן — לחץ להתחיל
              </p>
              <button
                onClick={() => setIsMeditating(true)}
                className="px-10 py-4 bg-gradient-to-l from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-lg font-bold rounded-full shadow-lg shadow-purple-600/30 transition-all duration-300 hover:scale-105"
              >
                התחל מדיטציה 🙏
              </button>
            </div>
          )}

          {/* Meditation Content (shown during meditation) */}
          {isMeditating && !completed && (
            <div className={`glass-card p-8 bg-gradient-to-b ${phaseInfo.color}`}>
              {/* Breathing indicator */}
              <div className="text-center mb-6">
                <div className="w-16 h-16 mx-auto rounded-full bg-purple-500/30 animate-breathe flex items-center justify-center">
                  <div className="w-8 h-8 rounded-full bg-purple-400/50" />
                </div>
                <p className="text-purple-300 text-sm mt-2">נשום... הרגש...</p>
              </div>

              {/* Meditation text */}
              <div className="text-white/90 leading-loose text-lg whitespace-pre-line text-right font-light">
                {meditation?.meditation}
              </div>

              {/* Complete button */}
              <div className="text-center mt-8">
                <button
                  onClick={() => {
                    setIsMeditating(false);
                    setCompleted(true);
                  }}
                  className="px-8 py-3 bg-gradient-to-l from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 text-white font-bold rounded-full shadow-lg transition-all duration-300 hover:scale-105"
                >
                  סיימתי ✓
                </button>
              </div>
            </div>
          )}

          {/* Completed State */}
          {completed && (
            <div className="glass-card p-8 text-center">
              <div className="text-6xl mb-4">🌟</div>
              <h2 className="text-2xl font-bold mb-2 text-glow">כל הכבוד!</h2>
              <p className="text-gray-300 mb-2">
                סיימת את המדיטציה של יום {dayNumber}
              </p>
              <p className="text-purple-300 text-sm mb-8">
                כל יום שאתה מתרגל — אתה מתקרב למציאות שאתה יוצר
              </p>

              {/* Daily reflection */}
              <div className="glass-card p-4 mb-6 text-right">
                <p className="text-gray-400 text-sm mb-2">💭 איך הרגשת? (אופציונלי)</p>
                <textarea
                  placeholder="כתוב כמה מילים על החוויה..."
                  className="w-full h-20 p-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-gray-600 resize-none focus:outline-none focus:border-purple-500/50 transition-colors text-sm"
                  dir="rtl"
                />
              </div>

              {/* Navigation */}
              <div className="flex gap-3">
                <button
                  onClick={() => {
                    setIsMeditating(false);
                    setCompleted(false);
                  }}
                  className="flex-1 px-6 py-3 border border-white/20 text-white rounded-full hover:bg-white/5 transition-colors"
                >
                  חזור למדיטציה
                </button>
                {dayNumber < 30 ? (
                  <a
                    href={`/journey/day/${dayNumber + 1}`}
                    className="flex-1 px-6 py-3 bg-gradient-to-l from-purple-600 to-indigo-600 text-white font-bold rounded-full hover:from-purple-500 hover:to-indigo-500 transition-all text-center"
                  >
                    ליום {dayNumber + 1} ←
                  </a>
                ) : (
                  <a
                    href="/journey/complete"
                    className="flex-1 px-6 py-3 bg-gradient-to-l from-amber-600 to-orange-600 text-white font-bold rounded-full hover:from-amber-500 hover:to-orange-500 transition-all text-center"
                  >
                    סיום המסע! 🎉
                  </a>
                )}
              </div>
            </div>
          )}

          {/* Day Navigation */}
          <div className="flex justify-between items-center mt-8 text-sm">
            {dayNumber > 1 ? (
              <a
                href={`/journey/day/${dayNumber - 1}`}
                className="text-gray-400 hover:text-purple-300 transition-colors"
              >
                → יום {dayNumber - 1}
              </a>
            ) : (
              <span />
            )}
            {dayNumber < 30 && (
              <a
                href={`/journey/day/${dayNumber + 1}`}
                className="text-gray-400 hover:text-purple-300 transition-colors"
              >
                יום {dayNumber + 1} ←
              </a>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
