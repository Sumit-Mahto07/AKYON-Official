import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "@/styles/globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { AIConsultantDrawer } from "@/components/features/ai-consultant/ai-consultant-drawer";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "AKYON | AI-First Technology Studio",
  description: "Premium technology studio specializing in AI, cloud infrastructure, and full-stack development. We transform ambitious ideas into scalable, revenue-driving digital products.",
  keywords: ["AI", "Machine Learning", "Web Development", "Cloud Solutions", "Technology Studio"],
  openGraph: {
    title: "AKYON | AI-First Technology Studio",
    description: "Premium technology studio specializing in AI, cloud infrastructure, and full-stack development.",
    url: "https://akyon.tech",
    siteName: "AKYON",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased">
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <AIConsultantDrawer />
      </body>
    </html>
  );
}