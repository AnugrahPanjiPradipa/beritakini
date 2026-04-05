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
  link: string;
  isoDate: string;
  categories?: string;
  description?: string;
  contentSnippet?: string;
  image?: string | NewsImage;
}

interface NewsDetailContentProps {
  news: NewsItem;
  popularSidebar: NewsItem[];
  getImageUrl: (imgData?: string | NewsImage) => string;
}

const NewsDetailContent = ({
  news,
  popularSidebar,
  getImageUrl,
}: NewsDetailContentProps) => {
  return (
    <main className="mx-auto max-w-7xl px-6 py-28">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* BAGIAN KIRI */}
        <div className="lg:col-span-8">
          <div className="flex items-center gap-3 mb-6 text-sm">
            <span className="bg-blue-600 text-white px-3 py-1 rounded font-bold uppercase">
              {news.categories || "Berita"}
            </span>
            <span className="text-gray-400">
              {new Date(news.isoDate).toLocaleDateString("id-ID", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </span>
          </div>

          <h1 className="text-3xl md:text-5xl font-bold text-gray-900 leading-tight mb-8">
            {news.title}
          </h1>

          <div className="relative aspect-video w-full mb-10 overflow-hidden rounded-3xl shadow-lg bg-gray-100">
            <Image
              src={getImageUrl(news.image)}
              alt={news.title}
              fill
              className="object-cover"
              priority
            />
          </div>

          <article className="prose prose-lg max-w-none text-gray-800">
            <p className="text-xl text-gray-600 mb-8 italic border-l-4 border-blue-500 pl-6 leading-relaxed font-serif">
              {news.description || news.contentSnippet}
            </p>

            <div className="font-serif leading-loose space-y-6">
              <p>
                Isi berita simulasi: Lorem ipsum dolor sit amet, consectetur
                adipiscing elit. Sed do eiusmod tempor incididunt ut labore et
                dolore magna aliqua.
              </p>
              <p>
                Ut enim ad minim veniam, quis nostrud exercitation ullamco
                laboris nisi ut aliquip ex ea commodo consequat.
              </p>
            </div>
          </article>
        </div>

        {/* SIDEBAR */}
        <aside className="lg:col-span-4">
          <div className="sticky top-28">
            <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-blue-500 pl-3 mb-6 rounded">
              Terpopuler
            </h2>

            <div className="flex flex-col gap-6">
              {popularSidebar.map((pop, i) => (
                <Link
                  key={i}
                  href={`/news/${encodeURIComponent(pop.title)}`}
                  className="flex gap-4 group"
                >
                  <div className="relative w-20 h-20 shrink-0 overflow-hidden rounded-xl bg-gray-100">
                    <Image
                      src={getImageUrl(pop.image)}
                      alt={pop.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>

                  <div className="flex flex-col justify-center">
                    <h3 className="font-bold text-gray-900 line-clamp-2 group-hover:text-blue-600 transition-colors text-sm leading-snug">
                      {pop.title}
                    </h3>
                    <span className="text-[10px] text-gray-400 uppercase mt-1 font-bold">
                      {pop.categories || "Nasional"}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
};

export default NewsDetailContent;
