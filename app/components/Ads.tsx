import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

const Ads = () => {
  const adsData = [
    {
      id: 1,
      title: "Promo Spesial Liburan Akhir Tahun!",
      desc: "Dapatkan diskon hingga 50% untuk reservasi grup sekolah.",
      image: "/hotel.jpg",
      bgColor: "bg-blue-500",
    },
    {
      id: 2,
      title: "Kunjungi Museum Brawijaya Sekarang!",
      desc: "Belajar sejarah perjuangan bangsa dengan cara yang seru.",
      image: "/museum.jpeg",
      bgColor: "bg-orange-500",
    },
    {
      id: 3,
      title: "Kunjungi Kajoetangan Heritage Sekarang!",
      desc: "Jalan panjang dengan penuh estetika dan keramaian kota.",
      image: "/kayutangan.jpeg",
      bgColor: "bg-green-500",
    },
  ];

  return (
    <div className="mx-auto max-w-7xl p-4 my-10">
      <Swiper
        modules={[Pagination, Autoplay]}
        spaceBetween={20}
        slidesPerView={1}
        loop={true}
        autoHeight
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
          el: ".ads-pagination",
        }}
        className="rounded-[32px] overflow-hidden"
      >
        {adsData.map((ad) => (
          <SwiperSlide key={ad.id}>
            <div
              className={`${ad.bgColor} text-white p-8 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8`}
            >
              {/* Sisi Kiri: Teks */}
              <div className="flex-1 space-y-4">
                <h2 className="text-3xl md:text-5xl font-bold leading-tight">
                  {ad.title}
                </h2>
                <p className="text-lg opacity-90 max-w-md">{ad.desc}</p>
              </div>

              {/* Sisi Kanan: Gambar */}
              <div className="flex-1 flex justify-center">
                <div className="relative w-full max-w-[400px] aspect-video bg-white rounded-3xl overflow-hidden shadow-2xl border-8 border-white/20">
                  <Image
                    src={ad.image}
                    alt={ad.title}
                    width={500}
                    height={500}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="ads-pagination flex justify-center mt-6 gap-2"></div>
    </div>
  );
};

export default Ads;
