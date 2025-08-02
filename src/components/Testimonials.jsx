// src/components/Testimonials.jsx
import React from "react";

const Testimonials = () => {
  const data = [
    {
      name: "Edy Pay",
      role: "Dosen Visioner",
      quote: "Setelah pakai DreamWorksEdition, Semua siswa saya jadi bisa ngedit video. TERHARU!",
    },
    {
      name: "Muhammad Chairudin",
      role: "Affiliate Produk Digital",
      quote: "Bukan sekadar closing, tapi tools ini bikin iklan saya viral... walau absurd.",
    },
    {
      name: "Hendra Adi Yudha",
      role: "Editor Film Absurd Lokal",
      quote: "Saya baru sadar hidup saya absurd setelah pakai tools DreamWorksEdition ini.",
    },
  ];

  return (
    <section className="py-16 bg-white dark:bg-[#0f172a] text-center px-6 md:px-16">
      <h2 className="text-3xl font-bold mb-4">💬 Testimoni Absurd</h2>
      <p className="text-gray-600 dark:text-gray-300 mb-10">
        Mereka sudah terjebak dalam keabsurdan DreamWorks Edition. Kamu kapan?
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {data.map((item, index) => (
          <div
            key={index}
            className="bg-gray-100 dark:bg-[#1e293b] p-6 rounded shadow-md hover:scale-105 transition"
          >
            <p className="italic mb-4 text-gray-800 dark:text-gray-100">“{item.quote}”</p>
            <h4 className="font-bold text-gray-900 dark:text-white">{item.name}</h4>
            <p className="text-sm text-gray-500 dark:text-gray-400">{item.role}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
