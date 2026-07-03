import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "מניפסט — יצירת המציאות שלך",
  description: "אפליקציית מדיטציה וזימון מציאות מותאמת אישית. תהליך של 30 יום ליצירת בריאות, שפע וזיווג.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="he" dir="rtl" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-gradient-to-b from-indigo-950 via-purple-950 to-slate-900 text-white font-sans">
        {children}
      </body>
    </html>
  );
}
