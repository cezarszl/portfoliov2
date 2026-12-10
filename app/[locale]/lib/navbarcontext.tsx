"use client";
import React, { useState } from "react";

interface INavbarContext {
  isOpened: boolean;
  setIsOpened: (open: boolean) => void;
}

const NavbarContext = React.createContext<INavbarContext | null>(null);

export function NavbarProvider({ children }: { children: React.ReactNode }) {
  const [isOpened, setIsOpened] = useState(false);
  return <NavbarContext.Provider value={{ isOpened, setIsOpened }}>{children}</NavbarContext.Provider>;
}

export function useNavbarContext() {
  const context = React.useContext(NavbarContext);
  if (!context) throw new Error("NavbarProvider is required");
  return context;
}
