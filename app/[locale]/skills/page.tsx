"use client";
import React, { useEffect, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperInstance } from "swiper";
import "swiper/css";
import { SkillData1, SkillData2 } from "../lib/constants";
import Image from "next/image";
import { Autoplay } from "swiper/modules";
import { useNavbarContext } from "../lib/navbarcontext";
import { usePathname } from "next/navigation";
import { useTranslation } from "react-i18next";
import { useReducedMotion } from "../lib/use-reduced-motion";
import { stripLocale } from "../lib/locale-path";

const Skills = () => {
  const { isOpened } = useNavbarContext();
  const { t } = useTranslation();
  const reducedMotion = useReducedMotion();
  const firstSwiper = useRef<SwiperInstance | null>(null);
  const secondSwiper = useRef<SwiperInstance | null>(null);

  useEffect(() => {
    for (const swiper of [firstSwiper.current, secondSwiper.current]) {
      if (!swiper) continue;
      swiper.params.speed = reducedMotion ? 0 : 5000;
      if (reducedMotion) swiper.autoplay.stop();
      else swiper.autoplay.start();
    }
  }, [reducedMotion]);

  const path = usePathname();
  const isSkillsPage = stripLocale(path) === "/skills";

  const content = (
    <>
      <div className="text-center">
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
          {t("skills.title")}
        </h1>
        <p className="text-base md:text-lg lg:text-xl md:mb-10">
          {t("skills.subtitle")}
        </p>
      </div>
      <Swiper
        onSwiper={(swiper) => {
          firstSwiper.current = swiper;
          if (reducedMotion) swiper.autoplay.stop();
        }}
        slidesPerView={5}
        loop={true}
        autoplay={reducedMotion ? false : {
          delay: 0,
          disableOnInteraction: false,
        }}
        speed={reducedMotion ? 0 : 5000}
        modules={[Autoplay]}
        className="w-full mt-20"
      >
        {SkillData1.map((skill, index) => (
          <SwiperSlide
            key={index}
            className="!flex flex-col items-center md:min-h-48 min-h-28"
          >
            <Image
              src={skill.Image}
              alt={skill.name}
              width={skill.width}
              height={skill.height}
              className="w-10 h-10 md:w-20 md:h-20"
            />
            <p className="absolute text-white text-[12px] md:text-[16px] my-[60px] md:my-[90px]">
              {skill.name}
            </p>
          </SwiperSlide>
        ))}
      </Swiper>
      <Swiper
        onSwiper={(swiper) => {
          secondSwiper.current = swiper;
          if (reducedMotion) swiper.autoplay.stop();
        }}
        slidesPerView={5}
        loop={true}
        autoplay={reducedMotion ? false : {
          delay: 0,
          disableOnInteraction: false,
          reverseDirection: true,
        }}
        speed={reducedMotion ? 0 : 5000}
        modules={[Autoplay]}
        className="w-full"
      >
        {SkillData2.map((skill, index) => (
          <SwiperSlide
            key={index}
            className="!flex flex-col items-center md:min-h-48 min-h-28"
          >
            <Image
              src={skill.Image}
              alt={skill.name}
              width={skill.width}
              height={skill.height}
              className="w-10 h-10 md:w-20 md:h-20"
            />
            <p className="absolute text-white text-[12px] md:text-[16px] my-[60px] md:my-[90px]">
              {skill.name}
            </p>
          </SwiperSlide>
        ))}
      </Swiper>
    </>
  );

  return (
    <>
      {isSkillsPage ? (
        <main
          className={`flex lg:w-[900px] min-h-min text-center justify-center flex-col mx-auto my-32 ${
            isOpened ? "mt-48" : ""
          }`}
        >
          {content}
        </main>
      ) : (
        content
      )}
    </>
  );
};

export default Skills;
