"use client";

import type { ReactNode } from "react";
import { useNavbarContext } from "../lib/navbarcontext";

export default function PageShell({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const { isOpened } = useNavbarContext();
  return (
    <main className={`flex lg:w-[900px] min-h-min text-center justify-center flex-col ${className} ${isOpened ? "mt-48" : ""}`}>
      {children}
    </main>
  );
}
