import React from "react";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <motion.header
      initial={{ opacity: 0, y: 60 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: "easeOut" }}
      className="bg-[#FEF3C7] dark:bg-[#1f1f1f] text-gray-800 dark:text-white py-20 px-4"
    >
      <div className="max-w-6xl mx-auto text-center">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 1 }}
          className="text-4xl md:text-6xl font-bold mb-4"
        >
          🎬 DreamWorks Edition
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 1 }}
          className="text-lg md:text-xl max-w-2xl mx-auto"
        >
          Prompt Generator yang bisa bikin cerita absurd, lucu, bahagia dan sedih, Tapi layak tayang dibioskop – tinggal klik doang!
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 1 }}
          className="mt-8 flex justify-center gap-4 flex-wrap"
        >
          <motion.a
            href="#showcase"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold px-6 py-2 rounded-lg shadow transition"
          >
            🌈 Coba Sekarang
          </motion.a>

          <motion.a
            href="#pricing"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-purple-600 hover:bg-purple-700 text-white font-semibold px-6 py-2 rounded-lg shadow transition"
          >
            🛒 Beli Premium
          </motion.a>
        </motion.div>
      </div>
    </motion.header>
  );
};

export default Hero;
