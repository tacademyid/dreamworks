import React from "react";

const Footer = () => {
  return (
    <footer className="bg-[#1e293b] text-gray-300 py-8 px-4 text-center">
      <div className="text-sm mb-2">
        Powered by <span className="text-yellow-400 font-semibold">TailwindCSS</span> &{" "}
        <span className="text-pink-400 font-semibold">Ngakak™</span>
      </div>
      <div className="flex justify-center gap-4 text-sm text-gray-400">
        <a
          href="https://web.facebook.com/RdhiMaya"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-white"
        >
          Facebook
        </a>
        <a
          href="https://wa.me/6285822072349"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-white"
        >
          WhatsApp
        </a>
        <a
          href="mailto:cademyta@gmail.com"
          className="hover:text-white"
        >
          Email
        </a>
      </div>
      <div className="mt-4 text-xs text-gray-500">
        © 2025 DreamWorksEdition. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
