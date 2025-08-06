import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Namdapha House | IIT Madras",
  description: "Official website of Namdapha House, IIT Madras - Experience the legacy, innovation, and community spirit",
  keywords: "Namdapha House, IIT Madras, student house, events, clubs, teams",
};

import Chatbot from '../components/ui/Chatbot';

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        {children}
        <Chatbot />
      </body>
    </html>
  );
}
