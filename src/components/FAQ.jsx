// src/components/FAQ.jsx
import React from "react";

const faqs = [
  {
    question: "Apakah tools ini bisa dijual kembali?",
    answer:
      "Tidak bisa, bro! Tools ini bukan gorengan, bukan MLM, apalagi bubur ayam. Ini khusus buat pemakaian pribadi yang absurd maksimal.",
  },
  {
    question: "Apakah ada support jika saya kesulitan?",
    answer:
      "Tentu! Kami sudah siapkan grup prioritas, isinya orang-orang absurd yang siap bantu... sambil ketawa. Admin-nya pun manusia (belum digantikan AI, sumpah).",
  },
  {
    question: "Saya gaptek, bisa pakai ini gak?",
    answer:
      "Bisa banget! Selama kamu bisa klik tombol, kamu sudah qualified jadi pengguna tools absurd ini. Bahkan nenek gue pun bisa generate cerita alien ngeronda.",
  },
  {
    question: "Apakah tools ini bisa menghasilkan cuan?",
    answer:
      "Tergantung seberapa niat kamu. Tools ini bisa bantu kamu bikin konten lucu, absurd, dan beda dari yang lain. Cuan? Bisa! Tapi jangan minta dibikinin ATM ya.",
  },
  {
    question: "Kalau saya salah klik, bisa ngebom kampung saya?",
    answer:
      "Tenang... belum bisa. Tapi kami sedang riset fitur untuk melempar tuyul ke rumah tetangga kalau kamu spam tombol generate. Sabar ya...",
  },
  {
    question: "Apakah ini termasuk sekte tertutup?",
    answer:
      "Tidak. Ini sekte terbuka, tapi cuma buat yang hatinya absurd dan pikirannya kreatif. Kalau kamu suka konten waras, mungkin kamu nyasar ke sini.",
  },
];

const FAQ = () => {
  return (
    <section className="py-20 bg-[#fef6ed] dark:bg-[#121212]" id="faq">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-[#1f2937] dark:text-white mb-4">
          ❓ Tanya-Tanya Absurd
        </h2>
        <p className="text-center text-gray-600 dark:text-gray-300 mb-12">
          Beberapa pertanyaan paling receh (tapi penting) dari para pengguna absurd kami 🧠
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white dark:bg-[#1e1e1e] p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700"
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <h3 className="text-lg font-semibold text-[#1f2937] dark:text-white mb-2">
                {faq.question}
              </h3>
              <p className="text-gray-600 dark:text-gray-300">{faq.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
