import type { ReactNode } from "react";
import "./globals.css";
import { inter, playfair } from "./fonts";
import { baseMetadata } from "@/lib/metadata";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { BookingProvider } from "@/components/forms/BookingProvider";
import { TopBar } from "@/components/layout/TopBar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingBook } from "@/components/layout/FloatingBook";
import { Loader } from "@/components/layout/Loader";

export const metadata = baseMetadata;

// Set the theme before paint to avoid a flash of the wrong colour scheme.
const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(!t){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}document.documentElement.setAttribute('data-theme',t);}catch(e){}})();`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${playfair.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <ThemeProvider>
          <BookingProvider>
            <Loader />
            <TopBar />
            <Navbar />
            <main>{children}</main>
            <Footer />
            <FloatingBook />
          </BookingProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
