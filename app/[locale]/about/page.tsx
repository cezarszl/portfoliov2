import Image from "next/image";
import { ArrowDownTrayIcon } from "@heroicons/react/24/solid";
import { notFound } from "next/navigation";
import initTranslations from "@/app/i18n";
import { isLocale } from "../lib/locale-path";
import PageShell from "../components/PageShell";
import type { Metadata } from "next";
import { pageMetadata } from "../lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const { t } = await initTranslations(locale, ["translation"]);
  return pageMetadata({ locale, path: "/about", title: t("seo.about.title"), description: t("seo.about.description") });
}

const About = async ({ params }: { params: Promise<{ locale: string }> }) => {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const { t } = await initTranslations(locale, ["translation"]);
  return (
    <PageShell className="mx-4 md:mx-auto my-32">
      <div className="text-center">
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
          {t("about.title")}
        </h1>
        <p className="text-base md:text-lg lg:text-xl mb-10 md:mb-20">
          {t("about.subtitle")}
        </p>
      </div>
      <div className="md:flex md:gap-16">
        <div className="w-full max-w-[418px] aspect-square block mx-auto md:hidden">
          <Image
            src="/images/about.webp"
            width={418}
            height={418}
            alt="Cezary's personal headshot"
            className="overflow-hidden w-full h-full object-cover border-2 border-gray-300 filter grayscale transition-all duration-500 ease-in-out cursor-cell hover:grayscale-0 hover:scale-102 mb-14"
          />
        </div>
        <div className="w-full md:w-6/12">
          <p className="text-xl font-normal text-left sm:text-justify">
            {t("about.content1")}
          </p>
          <div className="mt-[3rem] flex flex-col space-y-6 sm:space-y-0 sm:flex sm:flex-row items-center justify-center sm:space-x-6">
            <a
              href="https://coach-courses-us.s3.amazonaws.com/exercises/723/61551/0835f576ed5066d2f35ccab4acc12a23/cezary-szal-resume--1-.pdf"
              target="_blank"
              rel="noreferrer"
              className="px-[2rem] hover:bg-yellow-400 transition-all duration-200 py-[1rem] text-[18px] font-bold uppercase bg-[#55e6a5] text-black flex items-center space-x-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-400"
            >
              <span>{t("home.resumebtn")}</span>
              <ArrowDownTrayIcon className="w-[1.6rem] h-[1.7rem] text-black" aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="hidden md:block md:w-6/12">
          <Image
            src="/images/about.webp"
            width={420}
            height={420}
            alt="Cezary's personal headshot"
            className="overflow-hidden w-full object-cover border-2 border-gray-300 filter grayscale transition-all duration-500 ease-in-out cursor-cell hover:grayscale-0 hover:scale-102"
          />
        </div>
      </div>
      <div>
        <p className="text-xl font-normal text-left sm:text-justify mt-20">
          {t("about.content2")}
        </p>
        <p className="text-xl font-normal text-left sm:text-justify mt-12">
          {t("about.content3")}
        </p>
      </div>
    </PageShell>
  );
};

export default About;
