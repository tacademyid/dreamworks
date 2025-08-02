import React from "react";

const AboutDeveloper = () => {
  return (
    <section className="bg-gradient-to-b from-white to-gray-100 py-20 px-4 md:px-8 lg:px-24 text-center">
      <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
        🧑‍💻 Tentang Pengembang
      </h2>
      <p className="text-gray-700 max-w-3xl mx-auto text-lg leading-relaxed">
        Halo! Saya Rudhi Maya pengembang absurd di balik DreamWorks Edition. Saya percaya bahwa hidup terlalu singkat untuk membuat tools yang membosankan. Maka lahirlah aplikasi ini —
        perpaduan antara teknologi AI dan kebodohan visual yang sinematik!
      </p>
      <div className="mt-8">
        <p className="text-gray-500">Dibuat dengan ❤️, banyak kopi, dan sedikit kewarasan.</p>
        <p className="text-sm text-gray-400 mt-2">
          (P.S: Kalau kamu tertawa saat pakai tools ini, itu bug atau fitur?)
        </p>
        <p className="mt-6 text-blue-600 font-medium">
          Kalo lu mau ngajak ngopi sambil ngakak, hubungi aja nomor konyol ini 👉{' '}
          <a href="https://wa.me/6285822072349" target="_blank" rel="noopener noreferrer" className="underline">
            0858-2207-2349
          </a>
        </p>
      </div>
    </section>
  );
};

export default AboutDeveloper;
