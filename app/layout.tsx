import { Manrope, Geist } from "next/font/google";
import { Lexend } from "next/font/google";
import "./globals.css";
import Header from "./layout/components/Header";
import Footer from "./layout/components/Footer";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const manrope = Manrope({
    subsets: ["latin"],
    variable: "--font-manrope",
    display: "swap",
});


const lexend = Lexend({
    subsets: ["latin"],
    variable: "--font-lexend",
    display: "swap",
});

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html
            lang="en"
            className={cn(manrope.variable, lexend.variable, "font-sans", geist.variable)}
        >
            <body className="antialiased">
                <Header/>
                {children}
                <Footer/>
            </body>
        </html>
    );
}