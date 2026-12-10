import type { Locale } from "../lib/locale-path";
import initTranslations from "@/app/i18n";
import SkillsCarousel from "./SkillsCarousel";

export default async function SkillsSection({ locale, headingLevel = 1 }: { locale: Locale; headingLevel?: 1 | 2 }) {
  const { t } = await initTranslations(locale, ["translation"]);
  return (
    <>
      <div className="text-center">
        {headingLevel === 1
          ? <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">{t("skills.title")}</h1>
          : <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">{t("skills.title")}</h2>}
        <p className="text-base md:text-lg lg:text-xl md:mb-10">{t("skills.subtitle")}</p>
      </div>
      <SkillsCarousel />
    </>
  );
}
