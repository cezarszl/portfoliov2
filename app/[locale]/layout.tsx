import "./globals.css";
import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GoogleAnalytics } from "@next/third-parties/google";
import ContainerLayout from "./containerLayout";
import initTranslations from "@/app/i18n";
import i18nConfig from "@/app/i18nConfig";
import TranslationProvider from "@/app/[locale]/components/TranslationProvider";
import { isLocale } from "./lib/locale-path";

const i18nNamespaces = ["translation"];

export const metadata: Metadata = {
  title: "Cezary Szal - Web Developer",
  description: "Cezary Szal - Web Developer",
};

export function generateStaticParams() {
  return i18nConfig.locales.map((locale) => ({ locale }));
}

export default async function Layout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const { resources, t } = await initTranslations(locale, i18nNamespaces);

  return (
    <html lang={locale}>
      <body>
        <GoogleAnalytics gaId="G-HJL6D5SEH1" />
        <TranslationProvider
          key={locale}
          locale={locale}
          resources={resources}
          namespaces={i18nNamespaces}
        >
          <ContainerLayout locale={locale} legalNotice={t("footer.legalNotice")}>{children}</ContainerLayout>
        </TranslationProvider>
      </body>
    </html>
  );
}
