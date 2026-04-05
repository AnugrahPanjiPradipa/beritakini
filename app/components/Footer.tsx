import React from "react";
import {
  FaYoutube,
  FaInstagram,
  FaFacebookF,
  FaPaperPlane,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#2D3E50] text-white py-16 px-4 md:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Kolom 1: Logo & Branding */}
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-3">
            {/* Placeholder Logo */}
            <div className="w-10 h-10 rounded-lg flex items-center justify-center">
              <svg
                fill="#ffffff"
                viewBox="0 0 32 32"
                version="1.1"
                xmlns="http://www.w3.org/2000/svg"
                stroke="#ffffff"
              >
                <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
                <g
                  id="SVGRepo_tracerCarrier"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                ></g>
                <g id="SVGRepo_iconCarrier">
                  {" "}
                  <title>crop</title>{" "}
                  <path d="M20 8h-4v-4h4v4zM28 16v-4h-4v4h4zM28 24v-4h-4v4h4zM8 4v4h4v-4h-4zM20 16h4v4h-4v8h-16v-16h8v-4h4v4h4v4zM16 16h-8v8h8v-8zM28 4h-4v4h4v-4zM20 8v4h4v-4h-4z"></path>{" "}
                </g>
              </svg>
            </div>
            <h2 className="text-2xl font-bold tracking-tight">Berita Kini</h2>
          </div>
          <p className="text-gray-400 text-sm">
            © 2023 Berita Kini. All Rights Reserved.
          </p>

          <div className="mt-4">
            <h3 className="font-semibold mb-4 text-lg">Ikuti Kami</h3>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-red-500 transition-all"
              >
                <FaYoutube size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-pink-500 transition-all"
              >
                <FaInstagram size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-blue-600 transition-all"
              >
                <FaFacebookF size={18} />
              </a>
            </div>
          </div>
        </div>

        {/* Kolom 2: Telusuri */}
        <div>
          <h3 className="text-xl font-bold mb-6">Telusuri</h3>
          <ul className="flex flex-col gap-4 text-gray-400">
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Beranda
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Kesehatan
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Otomotif
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Politik
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Olahraga
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Nasional
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Internasional
              </a>
            </li>
          </ul>
        </div>

        {/* Kolom 3: Bantuan */}
        <div>
          <h3 className="text-xl font-bold mb-6">Bantuan</h3>
          <ul className="flex flex-col gap-4 text-gray-400">
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Kontak Kami
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Laporan Pembajakan
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Kebijakan
              </a>
            </li>
          </ul>
        </div>

        {/* Kolom 4: Langganan */}
        <div>
          <h3 className="text-xl font-bold mb-6">
            Berlangganan Berita Terbaru
          </h3>
          <div className="relative flex items-center">
            <input
              type="email"
              placeholder="Masukan email"
              className="w-full bg-white text-gray-800 py-4 px-6 rounded-xl outline-none pr-16"
            />
            <button className="absolute right-2 bg-blue-500 hover:bg-blue-600 p-3 rounded-lg text-white transition-colors">
              <FaPaperPlane size={18} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
