import React, { useState } from "react";
import VideoModal from "./VideoModal";
import videoData from "../data/videos";

const ShowcaseVideos = () => {
  const [selectedVideo, setSelectedVideo] = useState(null);

  return (
    <section id="showcase" className="py-16 px-4 bg-indigo-50 text-center">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold mb-4">
          🎬  Karya Indah, Visual Serius 
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-10">
          Lihat sendiri bagaimana tools ini berubah dari prompt konyol jadi tontonan yang seolah-olah disutradarai makhluk dari semesta lain.
        </p>

        {/* Responsive grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-8">
          {videoData.map((video) => (
            <div
              key={video.id}
              className="cursor-pointer"
              onClick={() => setSelectedVideo(video.id)}
              data-aos="zoom-in"
              data-aos-delay="100"
            >
              <div className="relative overflow-hidden rounded-lg shadow-lg">
                <img
                  src={`https://img.youtube.com/vi/${video.id}/hqdefault.jpg`}
                  alt={video.title}
                  className="w-full h-auto"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-40 hover:bg-opacity-60 transition">
                  <svg
                    className="w-12 h-12 text-white"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M6 4l12 6-12 6V4z" />
                  </svg>
                </div>
              </div>
              <p className="mt-2 font-semibold">{video.title}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {selectedVideo && (
        <VideoModal
          videoId={selectedVideo}
          onClose={() => setSelectedVideo(null)}
        />
      )}
    </section>
  );
};

export default ShowcaseVideos;
