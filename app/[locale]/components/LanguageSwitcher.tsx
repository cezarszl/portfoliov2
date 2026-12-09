"use client";
import { useRouter, usePathname } from "next/navigation";
import ReactCountryFlag from "react-country-flag";
import { localeFromPathname, localePath, type Locale } from "../lib/locale-path";
import { useTranslation } from "react-i18next";

export default function LanguageSwitcher() {
  const router = useRouter();
  const currentPathname = usePathname();
  const { t } = useTranslation();
  const currentLocale = localeFromPathname(currentPathname);

  const handleChange = (newLocale: Locale) => {
    if (newLocale === currentLocale) return;
    const days = 30;
    const date = new Date();
    date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
    const expires = "; expires=" + date.toUTCString();

    document.cookie = `NEXT_LOCALE=${newLocale};expires=${expires};path=/;Secure;SameSite=Lax`;
    router.push(localePath(currentPathname, newLocale));
  };

  return (
    <div className="flex flex-row gap-4 p-4">
      <button
        type="button"
        onClick={() => handleChange("en")}
        aria-label={t("language.english")}
        aria-current={currentLocale === "en" ? "true" : undefined}
        className="rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#55e6a5]"
      >
        <ReactCountryFlag
          countryCode="GB"
          svg
          aria-hidden="true"
          className="!w-8 !h-8"
        />
      </button>
      <button
        type="button"
        onClick={() => handleChange("de")}
        aria-label={t("language.german")}
        aria-current={currentLocale === "de" ? "true" : undefined}
        className="rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#55e6a5]"
      >
        <ReactCountryFlag
          countryCode="DE"
          svg
          aria-hidden="true"
          className="!w-8 !h-8"
        />
      </button>
    </div>
  );
}
