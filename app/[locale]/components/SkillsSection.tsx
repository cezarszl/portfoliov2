import type { Locale } from "../lib/locale-path";
import initTranslations from "@/app/i18n";
import SkillsCarousel from "./SkillsCarousel";

export default async function SkillsSection({ locale }: { locale: Locale }) {
  const { t } = await initTranslations(locale, ["translation"]);
  return (
    <>
      <div className="text-center">
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">{t("skills.title")}</h1>
        <p className="text-base md:text-lg lg:text-xl md:mb-10">{t("skills.subtitle")}</p>
      </div>
      <SkillsCarousel />
    </>
  );
}
