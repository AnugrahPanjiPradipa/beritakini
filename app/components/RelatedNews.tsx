import React from "react";
import Image from "next/image";
import Link from "next/link";

interface NewsImage {
  small?: string;
  medium?: string;
  large?: string;
}

interface NewsItem {
  title: string;
  image?: string | NewsImage;
  categories?: string;
  isoDate: string;
}

interface RelatedNewsProps {
  data: NewsItem[];
}

const RelatedNews = ({ data }: RelatedNewsProps) => {
  const getImageUrl = (imgData?: string | NewsImage): string => {
    if (!imgData) return "https://via.placeholder.com/400x250";
    if (typeof imgData === "string") return imgData;

    return (
      imgData.medium ||
      imgData.small ||
      imgData.large ||
      "https://via.placeholder.com/400x250"
    );
  };

  if (!data || data.length === 0) return null;

  return (
    <div className="mt-16 pt-10 border-t border-gray-100">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div className="border-l-4 border-blue-500 pl-3">
          <h2 className="text-2xl font-bold text-gray-900">Berita Terkait</h2>
        </div>

        <Link
          href="/"
          className="px-6 py-2 border border-blue-400 text-blue-500 rounded-xl hover:bg-blue-50 font-semibold transition-all text-sm"
        >
          Lihat Semua
        </Link>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {data.slice(0, 3).map((item, index) => (
          <Link
            key={index}
            href={`/news/${encodeURIComponent(item.title)}`}
            className="group flex flex-col gap-4"
          >
            {/* Thumbnail */}
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl shadow-sm bg-gray-100">
              <Image
                src={getImageUrl(item.image)}
                alt={item.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </div>

            {/* Content */}
            <div className="flex flex-col gap-3">
              <h3 className="font-bold text-gray-900 leading-snug group-hover:text-blue-600 transition-colors line-clamp-2">
                {item.title}
              </h3>

              <div className="flex items-center gap-2 text-xs text-gray-400">
                <span className="text-blue-500 font-bold uppercase tracking-tight">
                  {item.categories || "Nasional"}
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

export default RelatedNews;
