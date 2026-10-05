import { Geist, Geist_Mono, Inter, Space_Grotesk } from "next/font/google";
import { ClerkProvider } from "@clerk/nextjs";
import { ConvexClientProvider } from "@/components/providers/ConvexClientProvider";
import { AuthNotification } from "@/components/ui/Notification";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "700", "900"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata = {
  title: "InstaTry - AI-Powered Fashion Experience",
  description: "Virtually try on outfits, understand your style, get personalized recommendations, and discover looks made for you.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${inter.variable} ${spaceGrotesk.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-[#08080A] text-gray-200 selection:bg-brand-red selection:text-white font-sans">
        <ClerkProvider>
          <ConvexClientProvider>
            {children}
            <AuthNotification />
          </ConvexClientProvider>
        </ClerkProvider>
      </body>
    </html>
  );
}

