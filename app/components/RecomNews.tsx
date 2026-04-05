import React, { useEffect, useState } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

interface RecomNewsData {
  title: string;
  link: string;
  isoDate: string;
  image: {
    small: string;
    medium: string;
    large: string;
  };
}

const RecomNews = () => {
  const [recomNews, setRecomNews] = useState<RecomNewsData[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const res = await fetch("/api-berita/kumparan-news");
        const json = await res.json();
        setRecomNews(json.data.slice(4, 25));
      } catch (error) {
        console.error("Gagal mengambil berita:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchNews();
  }, []);

  const filterBerita = recomNews.filter((news) =>
    news.title.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const tampilanBerita = Array.from(
    {
      length: Math.ceil(filterBerita.length / 8),
    },
    (_, i) => filterBerita.slice(i * 8, i * 8 + 8),
  );

  if (loading) {
    return (
      <div className="w-full h-[400px] flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl p-4 py-10">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
        <div className="border-l-4 border-blue-500 pl-3 rounded">
          <h2 className="text-2xl font-bold text-gray-800">
            Rekomendasi Untuk Anda
          </h2>
        </div>
        <div className="border border-gray-300 rounded-xl w-full md:w-80 h-12 flex items-center overflow-hidden bg-white">
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="Cari disini..."
            className="flex-1 h-full p-3 outline-none text-sm"
          />
          <div className="pr-4 text-gray-400">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="w-5 h-5"
              stroke="currentColor"
            >
              <path
                d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
      </div>

      {filterBerita.length === 0 && searchQuery !== "" ? (
        <div className="py-20 text-center text-gray-500">
          Berita dengan judul &quot;{searchQuery}&quot; tidak ditemukan.
        </div>
      ) : (
        <Swiper
          modules={[Pagination, Navigation]}
          autoHeight={true}
          onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
          pagination={{
            el: ".custom-pagination",
            clickable: true,
            renderBullet: (index, className) => {
              return `<span class="${className}">${index + 1}</span>`;
            },
          }}
          navigation={{
            nextEl: ".next-btn",
            prevEl: ".prev-btn",
          }}
          className="recom-swiper"
        >
          {tampilanBerita.map((page, pageIndex) => (
            <SwiperSlide key={pageIndex}>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
                {page.map((item) => (
                  <a
                    key={item.link}
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col gap-3"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden rounded-2xl">
                      <Image
                        src={item.image.medium}
                        alt={item.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        height={500}
                        width={500}
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <h3 className="font-bold text-gray-900 leading-snug line-clamp-2 group-hover:text-blue-600 transition-colors">
                        {item.title}
                      </h3>
                      <div className="flex items-center gap-2 text-xs text-gray-400">
                        <span className="text-blue-500 font-bold uppercase text-[10px]">
                          Nasional
                        </span>
                        <span>•</span>
                        <span>
                          {new Date(item.isoDate).toLocaleDateString("id-ID", {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          })}
                        </span>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      )}

      <div className="flex flex-col md:flex-row items-center justify-between mt-10 gap-4 text-sm text-gray-500 pt-8 w-full">
        {/* Sisi Kiri: Info Teks */}
        <div>
          Showing
          <span className="font-semibold text-gray-900 mx-1">
            {activeIndex * 8 + 1} to{" "}
            {Math.min((activeIndex + 1) * 8, recomNews.length)}
          </span>
          of
          <span className="font-semibold text-gray-900 mx-1">
            {recomNews.length}
          </span>
          results
        </div>

        {/* Sisi Kanan: Navigasi Angka & Tombol */}
        <div className="flex items-center gap-4">
          {/* Tombol Previous */}
          <button className="prev-btn flex items-center gap-1 hover:text-blue-600 transition-colors disabled:opacity-30 disabled:cursor-not-allowed">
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
                d="M15 19l-7-7 7-7"
              />
            </svg>
            Previous
          </button>

          {/* Wadah Angka (Bullet) */}
          <div className="custom-pagination"></div>

          {/* Tombol Next */}
          <button className="next-btn flex items-center gap-1 hover:text-blue-600 transition-colors disabled:opacity-30 disabled:cursor-not-allowed">
            Next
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
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default RecomNews;
