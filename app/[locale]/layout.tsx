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
import { pageMetadata, siteOrigin } from "./lib/seo";

const i18nNamespaces = ["translation"];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const { t } = await initTranslations(locale, i18nNamespaces);
  return {
    metadataBase: siteOrigin ?? undefined,
    ...pageMetadata({
      locale,
      path: "/",
      title: t("seo.home.title"),
      description: t("seo.home.description"),
    }),
    verification: {
      google: "mudaVsZk6kY7NrTjtVS10E26Fm1fVgn4iVYhqI6kjsU",
    },
  };
}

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
          <ContainerLayout
            locale={locale}
            legalNotice={t("footer.legalNotice")}
          >
            {children}
          </ContainerLayout>
        </TranslationProvider>
      </body>
    </html>
  );
}
