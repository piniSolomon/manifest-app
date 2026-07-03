export default function Home() {
  return (
    <main className="flex-1 flex flex-col">
      {/* Hero Section */}
      <section className="flex-1 flex flex-col items-center justify-center px-6 py-20 bg-spiritual relative overflow-hidden">
        {/* Background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-3xl animate-breathe" />

        {/* Content */}
        <div className="relative z-10 text-center max-w-2xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-black mb-6 text-glow">
            מניפסט
          </h1>
          <p className="text-xl md:text-2xl text-purple-200 mb-4 font-light">
            יצירת המציאות שלך
          </p>
          <p className="text-lg text-gray-300 mb-12 max-w-lg mx-auto leading-relaxed">
            תהליך מונחה של 30 יום עם מדיטציות מותאמות אישית —
            לזימון בריאות, שפע וזיווג לחייך.
          </p>

          {/* CTA Button */}
          <a
            href="/onboarding"
            className="inline-block px-10 py-4 bg-gradient-to-l from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-lg font-bold rounded-full shadow-lg shadow-purple-600/30 transition-all duration-300 hover:scale-105 hover:shadow-purple-600/50"
          >
            התחל את המסע שלך ✨
          </a>
        </div>

        {/* Feature Cards */}
        <div className="relative z-10 mt-20 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto w-full">
          <FeatureCard
            icon="🧘"
            title="מדיטציות AI"
            description="מדיטציות שנוצרות במיוחד בשבילך, בכל יום מחדש"
          />
          <FeatureCard
            icon="✨"
            title="30 יום של שינוי"
            description="תהליך מובנה שמוביל אותך צעד אחר צעד ליצירת מציאות חדשה"
          />
          <FeatureCard
            icon="💫"
            title="בריאות · שפע · זיווג"
            description="בחר את התחום שלך והתחל לזמן את מה שאתה רוצה"
          />
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center py-6 text-gray-500 text-sm">
        <p>מניפסט © 2026 — בהשראת גישות מדעיות ליצירת מציאות</p>
      </footer>
    </main>
  );
}

function FeatureCard({ icon, title, description }: { icon: string; title: string; description: string }) {
  return (
    <div className="glass-card p-6 text-center hover:border-purple-500/30 transition-colors duration-300">
      <div className="text-4xl mb-4">{icon}</div>
      <h3 className="text-lg font-bold text-white mb-2">{title}</h3>
      <p className="text-gray-400 text-sm leading-relaxed">{description}</p>
    </div>
  );
}
