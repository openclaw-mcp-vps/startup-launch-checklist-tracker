import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LaunchTrack – Startup Launch Checklist Tracker",
  description: "Track startup launch tasks with deadlines. Comprehensive checklist tracker for startup launches with automated reminders and progress tracking."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="d2cb937f-2f5f-4c8e-ba7f-580c788e2497"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
