import Image from "next/image";
import TextEffect from "./components/TextEffect";
import { ArrowDownTrayIcon } from "@heroicons/react/24/solid";
import { EnvelopeIcon } from "@heroicons/react/24/solid";
import { BriefcaseIcon } from "@heroicons/react/24/solid";
import SkillsSection from "./components/SkillsSection";
import ProjectsSection from "./components/ProjectsSection";
import PageShell from "./components/PageShell";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, localePath } from "./lib/locale-path";
import initTranslations from "@/app/i18n";
import { absoluteUrl, jsonLd, seoLocalePath } from "./lib/seo";

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const { t } = await initTranslations(locale, ["translation"]);
  const homeUrl = absoluteUrl(seoLocalePath("/", locale));
  return (
    <PageShell className="mx-4 md:mx-auto my-12">
      {homeUrl && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd({
        "@context": "https://schema.org",
        "@graph": [
          { "@type": "Person", "@id": `${homeUrl}#person`, name: "Cezary Szal", url: homeUrl, image: absoluteUrl("/images/about.webp"), sameAs: ["https://github.com/cezarszl", "https://www.linkedin.com/in/cezary-szal/", "https://twitter.com/cezarszl"] },
          { "@type": "WebSite", "@id": `${homeUrl}#website`, name: "Cezary Szal Portfolio", url: homeUrl, inLanguage: locale },
        ],
      }) }} />}
      <div className="max-w-32 lg:max-w-lg w-[200px] h-[200px] mx-auto">
        <Image
          src="/images/profile.webp"
          className="rounded-full border-4 border-gray-300 shadow-lg transform transition-all md:hover:scale-105"
          width={200}
          height={200}
          sizes="(max-width: 1023px) 128px, 200px"
          loading="eager"
          alt="Cezary's personal headshot"
        />
      </div>
      <div className="text-center md:pt-28 min-h-24 lg:min-h-56">
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
          {t("home.welcome")}
        </h1>
        <TextEffect
          textEffect1={t("home.texteffect1")}
          textEffect2={t("home.texteffect2")}
          textEffect3={t("home.texteffect3")}
        />
      </div>
      <p className="mx-14 pt-12 text-xl font-normal text-center md:min-h-44">
        {t("home.message")}
      </p>
      <div className="pt-24 flex flex-col space-y-6 sm:space-y-0 sm:flex sm:flex-row items-center justify-center sm:space-x-6">
        <a
          href="https://coach-courses-us.s3.amazonaws.com/exercises/723/61551/0835f576ed5066d2f35ccab4acc12a23/cezary-szal-resume--1-.pdf"
          target="_blank"
          rel="noreferrer"
          className="px-[2rem] hover:bg-yellow-400 transition-all duration-200 py-[1rem] text-[18px] font-bold uppercase bg-[#55e6a5] text-black flex items-center space-x-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-400"
        >
          <span>{t("home.resumebtn")}</span>
          <ArrowDownTrayIcon className="w-[1.6rem] h-[1.7rem] text-black" aria-hidden="true" />
        </a>
        <Link href={localePath("/contact", locale)} className="px-[2rem] hover:bg-yellow-400 transition-all duration-200 py-[1rem] text-[18px] font-bold uppercase bg-[#55e6a5] text-black flex items-center space-x-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-400">
          <span>{t("home.gitbtn")}</span>
          <EnvelopeIcon className="w-[1.6rem] h-[1.7rem] text-black" aria-hidden="true" />
        </Link>
        <Link href={localePath("/projects", locale)} className="px-[2rem] hover:bg-yellow-400 transition-all duration-200 py-[1rem] text-[18px] font-bold uppercase bg-[#55e6a5] text-black flex items-center space-x-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-400">
          <span>{t("home.portfoliobtn")}</span>
          <BriefcaseIcon className="w-[1.6rem] h-[1.7rem] text-black" aria-hidden="true" />
        </Link>
      </div>
      <div className="mt-40">
        <SkillsSection locale={locale} headingLevel={2} />
      </div>
      <div className="mt-12">
        <ProjectsSection locale={locale} headingLevel={2} />
      </div>
    </PageShell>
  );
}
