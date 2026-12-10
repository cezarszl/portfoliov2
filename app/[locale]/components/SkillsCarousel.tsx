"use client";
import { useEffect, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperInstance } from "swiper";
import "swiper/css";
import { SkillData1, SkillData2 } from "../lib/constants";
import Image from "next/image";
import { Autoplay } from "swiper/modules";
import { useReducedMotion } from "../lib/use-reduced-motion";

const SkillsCarousel = () => {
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

  return (
    <>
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
};

export default SkillsCarousel;
