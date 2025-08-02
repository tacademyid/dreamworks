import React from "react";

const features = [
  {
    title: "🎥 Modular Scene",
    desc: "Struktur adegan 1–6 + opening & closing, semua absurd dan sinematik.",
    bg: "bg-yellow-100",
    delay: "0",
  },
  {
    title: "🎭 Karakter Gila",
    desc: "3 karakter absurd: manusia, hewan, & makhluk – semua bisa tampil!",
    bg: "bg-purple-100",
    delay: "100",
  },
  {
    title: "🧠 Output Natural",
    desc: "Gaya DreamWorks yang ngalir, lucu, dan tetap konsisten tiap scene.",
    bg: "bg-blue-100",
    delay: "200",
  },
  {
    title: "📦 Template Absurd",
    desc: "50+ template absurd siap pakai, tinggal klik langsung jadi cerita.",
    bg: "bg-green-100",
    delay: "300",
  },
  {
    title: "🪄 Ide Cerita",
    desc: "Kamu bisa buat cerita sendiri atau pakai ide otomatis dari AI.",
    bg: "bg-red-100",
    delay: "400",
  },
  {
    title: "🎨 Visual Style",
    desc: "Pilih gaya visual: DreamWorks, Pixar, Kartun, Realistik, dll.",
    bg: "bg-pink-100",
    delay: "500",
  },
  {
    title: "🧍 Karakter Sendiri",
    desc: "Tulis karakter versimu sendiri, nama & deskripsinya bebas banget!",
    bg: "bg-indigo-100",
    delay: "600",
  },
  {
    title: "🧩 Custom Modular",
    desc: "Atur sendiri aksi, dialog, backsound tiap scene sesukamu.",
    bg: "bg-teal-100",
    delay: "700",
  },
  {
    title: "📤 Modular Prompt Output",
    desc: "Output modular bilingual, siap pakai, lengkap dengan copy & export.",
    bg: "bg-orange-100",
    delay: "800",
  },
];

const Features = () => {
  return (
    <section className="py-20 px-6 bg-white dark:bg-[#1c1c1c] text-center" data-aos="fade-up">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-10 text-gray-800 dark:text-white">
          🚀 Fitur Unggulan DreamWorks Edition
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
          {features.map((item, index) => (
            <div
              key={index}
              className={`${item.bg} p-6 rounded-xl shadow transition duration-300 dark:bg-opacity-20`}
              data-aos="zoom-in-up"
              data-aos-delay={item.delay}
            >
              <h3 className="text-xl font-semibold mb-2 text-gray-800 dark:text-white">
                {item.title}
              </h3>
              <p className="text-gray-700 dark:text-gray-300">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
