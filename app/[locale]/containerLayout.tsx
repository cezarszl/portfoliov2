import { nunito } from "./lib/fonts";
import Navbar from "./components/NavBar";
import Footer from "./components/Footer";
import type { ReactNode } from "react";
import { NavbarProvider } from "./lib/navbarcontext";
import Particle from "./components/Particle";
import type { Locale } from "./lib/locale-path";

export default function ContainerLayout({
  children,
  locale,
  legalNotice,
}: Readonly<{
  children: ReactNode;
  locale: Locale;
  legalNotice: string;
}>) {
  return (
      <NavbarProvider>
        <div
          className={`min-h-screen w-full bg-cover bg-center ${nunito.className} antialiased`}
        >
          <Navbar />
          <Particle />
          {children}
          <Footer locale={locale} legalNotice={legalNotice} />
        </div>
      </NavbarProvider>
  );
}
