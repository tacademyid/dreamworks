import React from "react";

const plans = [
  {
    name: "Gratisan",
    price: "Rp0",
    features: ["Demo terbatas", "Output pendek", "Tanpa export"],
    buttonText: "Coba Dulu",
    buttonColor: "bg-gray-600 hover:bg-gray-700",
    disabled: true,
  },
  {
    name: "Kreator Pro",
    price: "Rp99.000",
    features: ["Full Akses Fitur", "Prompt Bilingual", "Export .txt + Dark Mode"],
    buttonText: "Beli Pro",
    buttonColor: "bg-yellow-400 hover:bg-yellow-500 text-black",
    disabled: true,
  },
  {
    name: "Tim Absurd",
    price: "Rp199.000",
    features: ["Semua Fitur Pro + Custom ChatGPT", "30+ Video Kelas Film Maker AI", "Group Support Prioritas"],
    buttonText: "Gabung Tim",
    buttonColor: "bg-purple-600 hover:bg-purple-700 text-white",
    disabled: false,
  },
];

const Pricing = () => {
  return (
    <section id="pricing" className="py-20 bg-[#fff1f2] dark:bg-[#1a1a1a]">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-3 text-[#1f2937] dark:text-white">
          💰 Paket Harga
        </h2>
        <p className="text-center text-gray-600 dark:text-gray-300 mb-12">
          Pilih paket absurd-mu sesuai kebutuhan dan gaya hidup sinematik!
        </p>

        <div className="grid gap-8 md:grid-cols-3">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative bg-white dark:bg-[#2d2d2d] p-6 rounded-xl shadow-md border border-gray-200 dark:border-gray-700 flex flex-col justify-between transition duration-300 ${
                plan.name === "Tim Absurd" ? "ring-4 ring-purple-500/50 scale-[1.02]" : ""
              }`}
            >
              {/* Badge untuk plan unggulan */}
              {plan.name === "Tim Absurd" && (
                <span className="absolute top-4 right-4 bg-purple-600 text-white text-xs font-semibold px-2 py-1 rounded shadow-sm animate-bounce">
                  🔥 Paling Worth It!
                </span>
              )}

              <div>
                <h3 className="text-xl font-semibold mb-2 dark:text-white">{plan.name}</h3>
                <p className="text-2xl font-bold mb-4 dark:text-white">{plan.price}</p>
                <ul className="mb-6 space-y-2 text-gray-600 dark:text-gray-300">
                  {plan.features.map((feature, idx) => (
                    <li key={idx}>• {feature}</li>
                  ))}
                </ul>
              </div>

              {/* Tombol */}
              {plan.disabled ? (
                <div className="relative group">
                  <button
                    className={`w-full px-4 py-2 font-semibold rounded transition ${plan.buttonColor} opacity-60 cursor-not-allowed`}
                    disabled
                  >
                    {plan.buttonText}
                  </button>
                  <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition bg-black text-white text-xs px-3 py-1 rounded shadow-lg z-10">
                    Maff, paket ini udah tutup
                  </div>
                </div>
              ) : (
                <a
  href="https://wa.me/6281234567890?text=Halo%20saya%20mau%20gabung%20Tim%20Absurd!"
  target="_blank"
  rel="noopener noreferrer"
  className={`block text-center px-4 py-2 font-semibold rounded transition ${plan.buttonColor}`}
>
  {plan.buttonText}
</a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
