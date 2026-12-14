import { Manrope } from "next/font/google";
import { Lexend } from "next/font/google";
import "./globals.css";
import Header from "./layout/components/Header";
import Footer from "./layout/components/Footer";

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
            className={`${manrope.variable} ${lexend.variable}`}
        >
            <body className="antialiased">
                <Header/>
                {children}
                <Footer/>
            </body>
        </html>
    );
}