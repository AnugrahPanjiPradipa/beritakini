import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link"; // Import Link untuk navigasi

interface PopularNewsData {
  title: string;
  link: string;
  isoDate: string;
  image: {
    small: string;
    medium: string;
    large: string;
  };
  categories: string;
}

const PopularNews = () => {
  const [popularNews, setPopularNews] = useState<PopularNewsData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const res = await fetch("/api-berita/kumparan-news");
        const json = await res.json();
        setPopularNews(json.data.slice(0, 3));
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
      <div className="w-full h-[600px] flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-6 py-4">
      <div className="border-l-4 border-blue-500 pl-3 mb-6 rounded">
        <h2 className="text-xl font-bold text-gray-800">Berita Terkini</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-4 lg:divide-x divide-gray-200">
        {popularNews.map((item, index) => (
          /* Bungkus dengan Link menuju rute dinamis [title] */
          <Link
            key={item.title}
            href={`/news/${encodeURIComponent(item.title)}`}
            className={`flex flex-row gap-4 group cursor-pointer ${
              index !== 0 ? "lg:pl-4" : ""
            }`}
          >
            <div className="relative shrink-0">
              <div className="absolute -top-3 -left-3 bg-black text-white text-xs font-bold w-7 h-7 md:w-10 md:h-10 flex items-center justify-center rounded-full z-10 antialiased">
                {index + 1}
              </div>
              <Image
                src={item.image.small}
                alt={item.title}
                width={150}
                height={150}
                className="rounded-xl object-cover w-[100px] h-[100px] md:w-[130px] md:h-[130px] lg:w-[150px] lg:h-[150px]"
              />
            </div>

            <div className="flex flex-col justify-between py-1">
              <h3 className="font-semibold text-sm md:text-base text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-3">
                {item.title}
              </h3>

              <div className="flex items-center gap-2 text-[10px] md:text-xs text-gray-500 mt-2">
                <span className="font-medium text-blue-500 uppercase">
                  {item.categories}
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
          </Link>
        ))}
      </div>
    </div>
  );
};

export default PopularNews;
