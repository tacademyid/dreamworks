import React from "react";
import { motion } from "framer-motion";

const DemoPreview = () => {
  return (
    <section className="py-20 px-6 bg-[#f0f8ff]" id="demo-preview">
      <div className="max-w-5xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold mb-4 text-gray-800"
        >
          🎬 Demo Langsung DreamWorks Edition
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          viewport={{ once: true }}
          className="text-lg text-gray-600 max-w-2xl mx-auto mb-10"
        >
          Saya sendiri yang memandu kamu keliling fitur DreamWorks Edition. Mulai dari modular prompt, output bilingual, sampai kelucuan absurd yang bisa bikin naskah animasi setara Hollywood... atau kampung sebelah.
        </motion.p>

        <motion.div
  className="w-full max-w-4xl aspect-video rounded-xl overflow-hidden shadow-lg mx-auto"
  initial={{ opacity: 0, scale: 0.9 }}
  whileInView={{ opacity: 1, scale: 1 }}
  transition={{ duration: 0.8, delay: 0.2 }}
  viewport={{ once: true }}
>
  <iframe
    src="https://www.youtube.com/embed/Ncc1q5Lk3Wc"
    title="Demo Video"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
    allowFullScreen
    className="w-full h-full"
  ></iframe>
</motion.div>
      </div>
    </section>
  );
};

export default DemoPreview;
