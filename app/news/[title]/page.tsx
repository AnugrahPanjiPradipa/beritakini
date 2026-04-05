"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import CommentSection from "@/app/components/CommentSection";
import RelatedNews from "@/app/components/RelatedNews";
import NewsDetailContent from "@/app/components/NewsDetailContent";

interface NewsImage {
  small?: string;
  medium?: string;
  large?: string;
}

export interface NewsItem {
  title: string;
  link: string;
  isoDate: string;
  categories?: string;
  description?: string;
  contentSnippet?: string;
  image?: string | NewsImage;
}

const NewsDetail = () => {
  const { title } = useParams();
  const decodedTitle = decodeURIComponent(title as string);

  const [news, setNews] = useState<NewsItem | null>(null);
  const [popularSidebar, setPopularSidebar] = useState<NewsItem[]>([]);
  const [allNewsItems, setAllNewsItems] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [recomData, setRecomData] = useState<NewsItem[]>([]);

  const getImageUrl = (imgData?: string | NewsImage): string => {
    if (!imgData) return "https://via.placeholder.com/800x450";
    if (typeof imgData === "string") return imgData;

    return (
      imgData.large ||
      imgData.medium ||
      imgData.small ||
      "https://via.placeholder.com/800x450"
    );
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [resAntara, resKumparan] = await Promise.all([
          fetch("/api-berita/antara-news/top-news"),
          fetch("/api-berita/kumparan-news"),
        ]);

        const antara = await resAntara.json();
        const kumparan = await resKumparan.json();

        const allNews: NewsItem[] = [
          ...(antara.data || []),
          ...(kumparan.data || []),
        ];

        const found = allNews.find((item) => item.title === decodedTitle);

        setNews(found || null);
        setAllNewsItems(allNews);
        setPopularSidebar((kumparan.data || []).slice(0, 3));

        const related = allNews
          .filter((item) => item.title !== decodedTitle)
          .slice(0, 3);

        setRecomData(related);
      } catch (error) {
        console.error("Gagal memuat data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [decodedTitle]);

  if (loading) {
    return (
      <div className="w-full h-[800px] flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (!news) {
    return (
      <div className="h-screen flex items-center justify-center">
        Berita tidak ditemukan
      </div>
    );
  }

  return (
    <div className="bg-white">
      <Navbar />

      <NewsDetailContent
        news={news}
        popularSidebar={popularSidebar}
        getImageUrl={getImageUrl}
      />

      <CommentSection />

      <div className="mx-auto max-w-7xl px-6 pb-20">
        <RelatedNews data={recomData} />
      </div>

      <Footer />
    </div>
  );
};

export default NewsDetail;
