import type { Metadata } from "next";
import { Inter, Space_Grotesk, Playfair_Display } from "next/font/google";
import "./globals.css";
import PageTransition from "@/components/PageTransition";
import Navbar from "@/components/Navbar";
import CustomCursor from "@/components/CustomCursor";
import NoiseOverlay from "@/components/NoiseOverlay";
import BackToTop from "@/components/BackToTop";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const grotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-grotesk", weight: ["400", "500", "600", "700"] });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-serif", weight: ["500", "600", "700"] });

export const metadata: Metadata = {
    title: "David Caleb — Web Developer & Digital Designer",
    description: "David Caleb builds modern, high-performance websites and digital experiences — web development, UI/UX, and graphic design.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className="dark">
            <body className={`${inter.variable} ${grotesk.variable} ${playfair.variable} font-sans bg-background text-foreground transition-colors duration-500`} suppressHydrationWarning>
                <Navbar />
                <CustomCursor />
                <NoiseOverlay />
                <PageTransition>
                    {children}
                </PageTransition>
                <BackToTop />
            </body>
        </html>
    );
}
