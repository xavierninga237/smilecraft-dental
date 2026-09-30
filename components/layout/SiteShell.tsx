import type { ReactNode } from "react";
import { ThemeProvider } from "./ThemeProvider";
import { BookingProvider } from "@/components/forms/BookingProvider";
import { Loader } from "./Loader";
import { TopBar } from "./TopBar";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { FloatingBook } from "./FloatingBook";
import { MobileActionBar } from "./MobileActionBar";
import { BackToTop } from "./BackToTop";

/** Everything that wraps a page: providers, header, footer and floating UI. */
export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <BookingProvider>
        <a href="#main" className="skip">Skip to content</a>
        <Loader />
        <TopBar />
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <FloatingBook />
        <BackToTop />
        <MobileActionBar />
      </BookingProvider>
    </ThemeProvider>
  );
}
