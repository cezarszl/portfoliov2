import ContactForm from "../components/ContactForm";
import PageShell from "../components/PageShell";
import { isLocale } from "../lib/locale-path";
import { notFound } from "next/navigation";
import Script from "next/script";
import initTranslations from "@/app/i18n";
import type { Metadata } from "next";
import { pageMetadata } from "../lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const { t } = await initTranslations(locale, ["translation"]);
  return pageMetadata({ locale, path: "/contact", title: t("seo.contact.title"), description: t("seo.contact.description") });
}

const Contact = async ({ params }: { params: Promise<{ locale: string }> }) => {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const { t } = await initTranslations(locale, ["translation"]);

  return (
    <PageShell className="mx-auto my-32">
      <div className="flex items-center justify-center min-h-96">
        <ContactForm locale={locale} />
      </div>

      <p className="pt-16 text-xl font-normal min-h-8">
        {t("contact.content1")}
      </p>
      <p className="text-xl font-normal min-h-8">{t("contact.content2")}</p>
      <p className="text-xl font-normal min-h-8">{t("contact.content3")}</p>
      <Script src="https://web3forms.com/client/script.js" async defer />
    </PageShell>
  );
};

export default Contact;
