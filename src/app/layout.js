import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "../../components/layout/Navbar";
import ButterflyTransition from "../../components/animations/ButterflyTransition";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: 'swap',
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ['300', '400', '500', '600', '700', '800'],
  display: 'swap',
});

export const metadata = {
  title: "Namdapha House - IIT Madras",
  description: "Official website of Namdapha House, IIT Madras. Explore our jungle-themed community, events, clubs, teams, and resources.",
  keywords: "Namdapha House, IIT Madras, student house, clubs, events, teams, jungle theme",
  authors: [{ name: "Namdapha House Web Team" }],
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#2F0046',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${poppins.variable}`}>
        <Navbar />
        <ButterflyTransition>
          <main className="main-content">
            {children}
          </main>
        </ButterflyTransition>
      </body>
    </html>
  );
}
