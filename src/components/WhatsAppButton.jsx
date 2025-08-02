import React from "react";
import { FaWhatsapp } from "react-icons/fa";

const WhatsAppButton = () => {
  const nomorWA = "6285822072349"; // GANTI dengan nomor WA kamu tanpa +
  const pesan = "Halo! Saya tertarik dengan DreamWorksEdition Prompt Generator-nya!";

  const link = `https://wa.me/${nomorWA}?text=${encodeURIComponent(pesan)}`;

  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 left-4 bg-green-500 hover:bg-green-600 text-white px-4 py-3 rounded-full shadow-lg flex items-center gap-2 z-50 transition"
    >
      <FaWhatsapp size={20} />
      <span className="font-semibold hidden sm:inline">Chat WhatsApp</span>
    </a>
  );
};

export default WhatsAppButton;
