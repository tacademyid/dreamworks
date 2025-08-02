import React from "react";

const CallToAction = () => {
  return (
    <section className="py-20 px-6 bg-yellow-100 dark:bg-yellow-200 text-center">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-4xl font-extrabold text-gray-900 mb-6">
          🚨 Saatnya Bikin Cerita Absurd!
        </h2>
        <p className="text-lg text-gray-700 mb-8">
          Jangan cuma jadi penonton hidupmu sendiri. Pakai <span className="font-bold">DreamWorks Edition</span> dan ubah ide receh jadi cerita sinematik yang bikin bioskop ketawa!
        </p>
        <a
          href="https://wa.me/6285822072349"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-purple-600 hover:bg-purple-700 text-white text-lg font-semibold px-8 py-4 rounded-lg shadow-lg transition duration-300"
        >
          🎬 Pesan Sekarang & Mulai Ngakak
        </a>
        <p className="text-sm text-gray-500 mt-4 italic">
          *Dijamin absurd. Kalau gak ketawa, uang kamu tetap gak kembali 😎
        </p>
      </div>
    </section>
  );
};

export default CallToAction;
