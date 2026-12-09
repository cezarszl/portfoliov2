"use client";
import Link from "next/link";
import { NavLinks } from "../lib/constants";
import { usePathname } from "next/navigation";
import { roboto_mono } from "../lib/fonts";
import { useState } from "react";
import { useNavbarContext } from "../lib/navbarcontext";
import { localeFromPathname, localePath, stripLocale } from "../lib/locale-path";
import { useTranslation } from "react-i18next";

import LanguageSwitcher from "./LanguageSwitcher";
const Navbar = () => {
  const path = usePathname();
  const locale = localeFromPathname(path);
  const routePath = stripLocale(path);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { setIsOpened } = useNavbarContext();
  const { t } = useTranslation();

  const toggleMenu = () => {
    const newIsMenuOpen = !isMenuOpen;
    setIsMenuOpen(newIsMenuOpen);
    setIsOpened(newIsMenuOpen);
  };

  return (
    <>
      <div className="flex justify-between p-4 mr-3">
        <LanguageSwitcher />
        {/* Toggle Button */}
        <button
          type="button"
          className="text-white lg:hidden z-20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#55e6a5]"
          onClick={toggleMenu}
          aria-label={t(isMenuOpen ? "navbar.closeMenu" : "navbar.openMenu")}
          aria-expanded={isMenuOpen}
          aria-controls="primary-navigation"
        >
          <svg
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            className="w-8 h-8"
            aria-hidden="true"
          >
            {isMenuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16m-7 6h7"
              />
            )}
          </svg>
        </button>

        <nav
          id="primary-navigation"
          aria-label={t("navbar.menu")}
          className={`${
            roboto_mono.className
          } absolute z-10 lg:relative top-0 lg:top-auto left-0 lg:left-auto lg:right-auto bg-custom-body lg:bg-transparent p-8 lg:p-0 transform lg:mt-0 mt-12 ${
            isMenuOpen ? "translate-x-0 visible" : "-translate-x-full invisible lg:visible lg:translate-x-0"
          } transition-transform duration-300 ease-in-out lg:flex lg:flex-row`}
        >
          {NavLinks.map((nav) => {
            const active =
              nav.link === "/"
                ? routePath === "/"
                : routePath === nav.link || routePath.startsWith(`${nav.link}/`);
            return (
              <Link
                key={nav.name}
                href={localePath(nav.link, locale)}
                onClick={() => {
                  setIsMenuOpen(false);
                  setIsOpened(false);
                }}
                aria-current={active ? "page" : undefined}
                className={`group text-lg lg:text-xl flex mb-3 lg:mb-0 lg:mr-5 items-center hover:text-gray-400 ${
                  active ? "text-gray-400 underline" : "text-white"
                } focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#55e6a5]`}
              >
                <nav.icon
                  className={`transition-all duration-300 ease-in-out w-4 h-4 lg:w-5 lg:h-5 mr-1 ${
                    active ? "text-gray-400" : "text-white"
                  } group-hover:scale-110`}
                />
                {t("navbar." + nav.name)}
              </Link>
            );
          })}
        </nav>
      </div>
    </>
  );
};

export default Navbar;
