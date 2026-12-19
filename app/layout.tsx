import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TopSpot Find | Daily Blessings, Quotes & Prayers",
  description: "Find thoughtful good morning blessings, good night wishes, Sunday blessings, birthday blessings and daily inspiration.",
  keywords: ["good morning blessings", "good night blessings", "Sunday blessings", "birthday blessings", "daily inspirational blessings"],
  openGraph: {
    title: "TopSpot Find — A little light for every day",
    description: "Heartwarming blessings and inspiration to share with the people you love.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}