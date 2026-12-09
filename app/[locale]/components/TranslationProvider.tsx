"use client";

import { PropsWithChildren, useState } from "react";
import { I18nextProvider } from "react-i18next";
import { createInstance, Resource } from "i18next";
import { initReactI18next } from "react-i18next/initReactI18next";
import i18nConfig from "@/app/i18nConfig";

interface TranslationProviderProps {
  locale: string;
  namespaces: string[];
  resources: Resource;
}
export default function TranslationProvider({
  children,
  locale,
  namespaces,
  resources,
}: PropsWithChildren<TranslationProviderProps>) {
  const [i18n] = useState(() => {
    const instance = createInstance();
    instance.use(initReactI18next).init({
      lng: locale,
      resources,
      fallbackLng: i18nConfig.defaultLocale,
      supportedLngs: i18nConfig.locales,
      defaultNS: namespaces[0],
      ns: namespaces,
      initImmediate: false,
    });
    return instance;
  });

  return <I18nextProvider i18n={i18n}>{children}</I18nextProvider>;
}
