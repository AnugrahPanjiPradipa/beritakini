import React from "react";
import Image from "next/image";

const CommentSection = () => {
  return (
    <div className="my-16 mx-15 md:mx-35 max-w-7xl border-t border-gray-100">
      {/* Header Komentar */}
      <div className="border-l-4 border-blue-500 pl-3 mb-8">
        <h2 className="text-2xl font-bold text-gray-900">Komentar</h2>
      </div>

      {/* Form Input Komentar */}
      <div className="flex gap-4 mb-12">
        <div className="relative w-12 h-12 shrink-0 overflow-hidden rounded-lg">
          <Image
            src="https://i.pravatar.cc/150?u=user1"
            alt="User Avatar"
            fill
            className="object-cover"
          />
        </div>
        <div className="flex-1 flex flex-col gap-4">
          <textarea
            placeholder="Apa yang ingin anda tanyakan?"
            className="w-full min-h-[120px] p-4 bg-white border border-gray-200 rounded-xl outline-none focus:border-blue-500 transition-all resize-none text-sm"
          />
          <div className="flex justify-between items-center">
            <span className="text-xs text-gray-400">0/50</span>
            <button className="bg-blue-500 text-white px-8 py-2.5 rounded-lg font-bold hover:bg-blue-600 transition-all shadow-md shadow-blue-100">
              Kirim
            </button>
          </div>
        </div>
      </div>

      {/* Daftar Komentar */}
      <div className="space-y-8">
        {/* Komentar 1 */}
        <div className="flex gap-4">
          <div className="relative w-12 h-12 shrink-0 overflow-hidden rounded-lg">
            <Image
              src="https://i.pravatar.cc/150?u=user2"
              alt="Avatar"
              fill
              className="object-cover"
            />
          </div>
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <h4 className="font-bold text-gray-900 text-sm">
                UJANG YUSMEIDI S.P., M.Agr.
              </h4>
              <span className="text-gray-300">•</span>
              <span className="text-xs text-gray-400">28 Mar 2024 11:15</span>
            </div>
            <p className="text-sm text-gray-700 leading-relaxed">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Quia temporibus dolorem itaque, voluptates, deleniti mollitia aliquid aperiam saepe porro, tenetur eveniet sunt cum facilis error?
            </p>
            <button className="text-blue-500 font-bold text-xs hover:underline w-fit">
              Balas
            </button>

            {/* Balasan (Nested Comment) */}
            <div className="mt-4 flex gap-4">
              <div className="relative w-10 h-10 shrink-0 overflow-hidden rounded-lg">
                <Image
                  src="https://i.pravatar.cc/150?u=user3"
                  alt="Avatar"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2">
                  <h4 className="font-bold text-gray-900 text-sm">
                    DINA RIKHA RIYANAWATI, S.Pd
                  </h4>
                  <span className="text-gray-300">•</span>
                  <span className="text-xs text-gray-400">
                    28 Mar 2024 11:15
                  </span>
                </div>
                <p className="text-sm text-gray-700">
                  Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quas at facilis sit nemo ullam dolor commodi culpa sequi, ratione asperiores! Vel eligendi praesentium odio impedit?
                </p>
                <button className="text-blue-500 font-bold text-xs hover:underline w-fit mt-1">
                  Balas
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommentSection;
