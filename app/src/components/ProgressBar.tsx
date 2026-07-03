"use client";

interface ProgressBarProps {
  currentDay: number;
  totalDays?: number;
  showLabel?: boolean;
}

export default function ProgressBar({
  currentDay,
  totalDays = 30,
  showLabel = true,
}: ProgressBarProps) {
  const progress = Math.min((currentDay / totalDays) * 100, 100);

  return (
    <div className="w-full">
      {showLabel && (
        <div className="flex justify-between items-center mb-2 text-sm">
          <span className="text-gray-400">התקדמות במסע</span>
          <span className="text-purple-300 font-medium">
            יום {currentDay} מתוך {totalDays}
          </span>
        </div>
      )}
      <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-l from-purple-500 to-indigo-500 rounded-full transition-all duration-1000 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
      {/* Day markers */}
      <div className="flex justify-between mt-1">
        {[1, 5, 10, 15, 20, 25, 30].map((day) => (
          <div
            key={day}
            className={`w-1.5 h-1.5 rounded-full transition-colors ${
              currentDay >= day ? "bg-purple-400" : "bg-white/20"
            }`}
            title={`יום ${day}`}
          />
        ))}
      </div>
    </div>
  );
}
