"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function Slider() {
  return (
    <Swiper
      modules={[Autoplay, Pagination, Navigation]}
      slidesPerView={1}
      pagination={{ clickable: true }}
      loop
      navigation={{
        nextEl: ".next-btn",
        prevEl: ".prev-btn",
      }}
      autoplay={{ delay: 4000 }}
    >
      <SwiperSlide>
        <div className="w-full lg:h-160 bg-center h-150 bg-cover bg-[url('/top4.webp')] lg:bg-[url('/top1.webp')]"></div>
      </SwiperSlide>
      <SwiperSlide>
        <div className="w-full lg:h-160 h-150 bg-center bg-cover bg-[url('/top9.webp')] lg:bg-[url('/top2.webp')]"></div>
      </SwiperSlide>
      <SwiperSlide>
        <div className="w-full  lg:h-160 h-150 bg-center bg-contain lg:bg-cover bg-[url('/top6.webp')] lg:bg-[url('/top5.webp')]"></div>
      </SwiperSlide>
       <SwiperSlide>
        <div className="w-full  lg:h-160 h-150 bg-center bg-contain lg:bg-cover bg-[url('/top8.webp')] lg:bg-[url('/top7.webp')]"></div>
      </SwiperSlide>
       <SwiperSlide>
        <div className="w-full  lg:h-160 h-150 bg-center bg-cover bg-[url('/top11.webp')] lg:bg-[url('/top10.webp')]"></div>
      </SwiperSlide>

      <button className=" next-btn bg-gray-400 absolute right-4 top-[54vh] lg:block hidden z-50 rounded-full p-4">
        <img src="/icons8-right-50.png" className="w-4"></img>
      </button>
      <button className="prev-btn bg-gray-400 absolute left-4  top-[54vh] hidden lg:block z-10 rounded-full p-4">
        <img src="/icons8-left-48.png" className="w-4"></img>
      </button>
    </Swiper>
  );
}
