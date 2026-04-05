// app/components/Headline.tsx
import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import Image from "next/image";
import Link from "next/link"; // Pastikan Link diimport

import "swiper/css";
import "swiper/css/navigation";

interface NewsItem {
  title: string;
  link: string;
  description: string;
  isoDate: string;
  image: string;
}

const Headline = () => {
  const [newsData, setNewsData] = useState<NewsItem[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const res = await fetch("/api-berita/antara-news/top-news");
        const json = await res.json();
        setNewsData(json.data.slice(0, 5));
      } catch (error) {
        console.error("Gagal mengambil berita:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchNews();
  }, []);

  if (loading) {
    return (
      <div className="mx-auto max-w-7xl w-full min-h-[320px] flex items-center justify-center px-6 py-10">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="w-full bg-white py-7">
      <div className="mx-auto max-w-7xl px-6 py-6">
        <Swiper
          modules={[Navigation, Autoplay]}
          spaceBetween={40}
          slidesPerView={1}
          autoplay={{ delay: 5000 }}
          onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
          navigation={{
            nextEl: ".custom-next",
            prevEl: ".custom-prev",
          }}
          className="relative"
        >
          {newsData.map((item, index) => (
            <SwiperSlide key={index}>
              <div className="flex flex-col lg:flex-row lg:items-stretch items-center gap-8 lg:gap-10">
                <div className="w-full lg:w-1/2 order-2 lg:order-1 lg:min-w-0">
                  <p className="text-blue-500 font-bold text-sm tracking-widest uppercase mb-4">
                    Headline
                  </p>

                  <Link href={`/news/${encodeURIComponent(item.title)}`}>
                    <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 leading-tight mb-5 hover:text-blue-600 transition-colors cursor-pointer">
                      {item.title}
                    </h1>
                  </Link>

                  <p className="text-gray-500 text-base md:text-lg mb-6">
                    {item.description} ...
                  </p>

                  <div className="flex items-center gap-2 text-gray-400 text-sm mb-8">
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                      />
                    </svg>
                    {new Date(item.isoDate).toLocaleDateString("id-ID", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </div>

                  <Link
                    href={`/news/${encodeURIComponent(item.title)}`}
                    className="inline-flex items-center text-blue-600 font-bold hover:gap-3 transition-all duration-300"
                  >
                    Baca Selengkapnya
                    <svg
                      className="w-5 h-5 ml-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M17 8l4 4m0 0l-4 4m4-4H3"
                      />
                    </svg>
                  </Link>
                </div>

                <div className="w-full lg:w-1/2 order-1 lg:order-2 lg:min-w-0">
                  {/* Gambar juga bisa diklik menuju detail */}
                  <Link href={`/news/${encodeURIComponent(item.title)}`}>
                    <div className="aspect-4/3 w-full max-w-2xl mx-auto lg:max-w-none overflow-hidden rounded-4xl shadow-2xl cursor-pointer">
                      <Image
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                        width={500}
                        height={500}
                      />
                    </div>
                  </Link>
                </div>
              </div>
            </SwiperSlide>
          ))}

          {/* Kontrol Navigasi */}
          <div className="flex items-center justify-center gap-6 mt-12">
            <button className="custom-prev p-2 rounded-full border border-gray-200 text-gray-400 hover:bg-blue-500 hover:text-white transition-all">
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>

            <div className="flex items-center font-medium text-gray-400 gap-4">
              <span className="text-gray-900 font-bold text-sm">
                {activeIndex + 1}
              </span>
              <span className="opacity-40">dari</span>
              <span className="text-sm">{newsData?.length}</span>
            </div>

            <button className="custom-next p-2 rounded-full border border-gray-200 text-gray-400 hover:bg-blue-500 hover:text-white transition-all">
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </div>
        </Swiper>
      </div>
    </div>
  );
};

export default Headline;
