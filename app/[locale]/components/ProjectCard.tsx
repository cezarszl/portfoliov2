"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslation } from "react-i18next";
import { validExternalLink } from "../lib/external-link";
import { localeFromPathname, localePath } from "../lib/locale-path";
import { useReducedMotion } from "../lib/use-reduced-motion";

interface ProjectCardProps {
  id: number;
  image: string;
  title: string;
  description: string;
  technologies: string;
  gitHubLink: string;
  demoLink: string;
}

export default function ProjectCard({
  id,
  image,
  title,
  description,
  technologies,
  gitHubLink,
  demoLink,
}: ProjectCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const frontButton = useRef<HTMLButtonElement>(null);
  const backButton = useRef<HTMLButtonElement>(null);
  const reducedMotion = useReducedMotion();
  const pathname = usePathname();
  const locale = localeFromPathname(pathname);
  const { t } = useTranslation();
  const demo = validExternalLink(demoLink);

  function handleFlip() {
    if (isAnimating) return;
    setIsAnimating(!reducedMotion);
    setIsFlipped((flipped) => !flipped);
    requestAnimationFrame(() => {
      (isFlipped ? frontButton : backButton).current?.focus();
    });
  }

  return (
    <div className="flex w-full max-w-[400px] h-[400px] rounded-md border-4 border-gray-300 my-10">
      <motion.div
        className="flip-card-inner relative w-full h-full"
        initial={false}
        animate={{ rotateY: isFlipped ? 180 : 360 }}
        transition={{ duration: reducedMotion ? 0 : 0.6 }}
        onAnimationComplete={() => setIsAnimating(false)}
      >
        <button
          ref={frontButton}
          type="button"
          style={{ backgroundImage: `url(${image})` }}
          className="flip-card-front inset-0 w-full h-full bg-cover bg-center cursor-pointer focus-visible:outline focus-visible:outline-4 focus-visible:-outline-offset-8 focus-visible:outline-[#55e6a5]"
          onClick={handleFlip}
          tabIndex={isFlipped ? -1 : 0}
          aria-hidden={isFlipped}
          aria-label={t("projectcard.showDetails", { title })}
        />
        <div
          className="flip-card-back inset-0 w-full h-full group bg-black text-white flex flex-col px-6 overflow-y-auto"
          aria-hidden={!isFlipped}
        >
          <button
            ref={backButton}
            type="button"
            className="absolute inset-0 w-full h-full cursor-pointer focus-visible:outline focus-visible:outline-4 focus-visible:-outline-offset-8 focus-visible:outline-[#55e6a5]"
            onClick={handleFlip}
            tabIndex={isFlipped ? 0 : -1}
            aria-label={t("projectcard.showImage", { title })}
          />
          <div className="relative pointer-events-none flex flex-col gap-5">
            <h2 className="text-white text-2xl font-semibold">{title}</h2>
            <p className="text-white text-base text-left sm:text-justify">{description}</p>
            <p className="text-white text-base text-center">
              {t("projectcard.techstack")}:
              <span className="font-bold"> {technologies}</span>
            </p>
          </div>
          <div className="relative flex flex-wrap gap-2 justify-evenly items-center w-full mt-auto pt-4 pb-2">
            <Link
              href={localePath(`/projects/${id}`, locale)}
              tabIndex={isFlipped ? 0 : -1}
              className="flex items-center no-underline hover:underline text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#55e6a5]"
            >
              {t("projectcard.viewdetails")}
            </Link>
            {id === 3 && (
              <Link
                href={localePath(`/projects/${id}/casestudy`, locale)}
                tabIndex={isFlipped ? 0 : -1}
                className="flex items-center no-underline hover:underline text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#55e6a5]"
              >
                {t("projectcard.casestudy")}
              </Link>
            )}
            <Link
              href={gitHubLink}
              tabIndex={isFlipped ? 0 : -1}
              className="flex items-center no-underline hover:underline text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#55e6a5]"
            >
              {t("projectcard.github")}
            </Link>
            {demo && (
              <Link
                href={demo}
                tabIndex={isFlipped ? 0 : -1}
                className="flex items-center no-underline hover:underline text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#55e6a5]"
              >
                {t("projectcard.demo")}
              </Link>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
