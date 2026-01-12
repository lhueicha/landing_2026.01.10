import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-body" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-heading" });

export const metadata: Metadata = {
    title: "Luis Alejandro Hueicha Raimapo | Civil Engineer & Geotechnics",
    description: "Senior Civil Engineer specializing in Soil Mechanics, Geotechnics, and Structural Engineering. Based in Chile with global expertise.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className={`${inter.variable} ${outfit.variable}`}>
            <body className="font-body antialiased">
                {children}
            </body>
        </html>
    );
}
