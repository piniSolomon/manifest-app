"use client";

import { useState } from "react";

const AREAS = [
  {
    id: "health",
    icon: "💚",
    title: "בריאות",
    description: "ריפוי, אנרגיה, חיוניות וגוף בריא",
  },
  {
    id: "abundance",
    icon: "💰",
    title: "שפע ופרנסה",
    description: "שפע כלכלי, הזדמנויות והצלחה מקצועית",
  },
  {
    id: "love",
    icon: "💜",
    title: "זיווג ואהבה",
    description: "משיכת אהבה, חיזוק מערכות יחסים וחיבור עמוק",
  },
];

export default function OnboardingPage() {
  const [selectedArea, setSelectedArea] = useState<string | null>(null);
  const [intention, setIntention] = useState("");
  const [step, setStep] = useState(1);

  return (
    <main className="flex-1 flex flex-col items-center justify-center px-6 py-12 bg-spiritual min-h-screen">
      <div className="max-w-lg w-full">
        {/* Progress indicator */}
        <div className="flex justify-center gap-2 mb-12">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className={`w-3 h-3 rounded-full transition-colors ${
                s <= step ? "bg-purple-500" : "bg-gray-700"
              }`}
            />
          ))}
        </div>

        {/* Step 1: Choose Area */}
        {step === 1 && (
          <div className="text-center">
            <h1 className="text-3xl font-bold mb-3 text-glow">מה תרצה לזמן?</h1>
            <p className="text-gray-400 mb-8">בחר את התחום שבו תרצה ליצור שינוי</p>

            <div className="grid gap-4">
              {AREAS.map((area) => (
                <button
                  key={area.id}
                  onClick={() => {
                    setSelectedArea(area.id);
                    setStep(2);
                  }}
                  className={`glass-card p-6 text-right hover:border-purple-500/50 transition-all duration-300 cursor-pointer ${
                    selectedArea === area.id ? "border-purple-500/50 bg-purple-500/10" : ""
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span className="text-3xl">{area.icon}</span>
                    <div>
                      <h3 className="text-lg font-bold text-white">{area.title}</h3>
                      <p className="text-gray-400 text-sm">{area.description}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 2: Set Intention */}
        {step === 2 && (
          <div className="text-center">
            <h1 className="text-3xl font-bold mb-3 text-glow">מה הכוונה שלך?</h1>
            <p className="text-gray-400 mb-8">
              תאר במילים שלך מה אתה רוצה לזמן לחייך
            </p>

            <textarea
              value={intention}
              onChange={(e) => setIntention(e.target.value)}
              placeholder="לדוגמה: אני רוצה למשוך בריאות מושלמת ואנרגיה גבוהה לכל יום..."
              className="w-full h-32 p-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 resize-none focus:outline-none focus:border-purple-500/50 transition-colors"
              dir="rtl"
            />

            <div className="flex gap-3 mt-8">
              <button
                onClick={() => setStep(1)}
                className="flex-1 px-6 py-3 border border-white/20 text-white rounded-full hover:bg-white/5 transition-colors"
              >
                חזרה
              </button>
              <button
                onClick={() => setStep(3)}
                disabled={!intention.trim()}
                className="flex-1 px-6 py-3 bg-gradient-to-l from-purple-600 to-indigo-600 text-white font-bold rounded-full disabled:opacity-50 disabled:cursor-not-allowed hover:from-purple-500 hover:to-indigo-500 transition-all"
              >
                המשך
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Ready */}
        {step === 3 && (
          <div className="text-center">
            <div className="text-6xl mb-6 animate-breathe">🌟</div>
            <h1 className="text-3xl font-bold mb-3 text-glow">המסע שלך מתחיל!</h1>
            <p className="text-gray-300 mb-4">
              במשך 30 הימים הקרובים, תקבל מדיטציה מותאמת אישית בכל יום.
            </p>
            <p className="text-purple-300 mb-8 text-sm">
              המדיטציות נוצרות באמצעות AI בהתאם לכוונה שלך ולשלב שבו אתה נמצא במסע.
            </p>

            <div className="glass-card p-4 mb-8 text-right">
              <p className="text-gray-400 text-sm mb-1">הכוונה שלך:</p>
              <p className="text-white">{intention}</p>
            </div>

            <a
              href="/journey/day/1"
              className="inline-block px-10 py-4 bg-gradient-to-l from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-lg font-bold rounded-full shadow-lg shadow-purple-600/30 transition-all duration-300 hover:scale-105"
            >
              התחל יום 1 🚀
            </a>
          </div>
        )}
      </div>
    </main>
  );
}
