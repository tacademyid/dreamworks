import React, { useState, useEffect } from "react";
import { FaArrowDown, FaArrowUp } from "react-icons/fa";

const ScrollButtons = () => {
  const [isVisible, setIsVisible] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToBottom = () => {
    window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
  };

  const toggleVisibility = () => {
    if (window.scrollY > 300) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  };

  useEffect(() => {
    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  return (
    <>
      {isVisible && (
        <div className="fixed bottom-6 right-4 flex flex-col gap-3 z-50">
          <button
            onClick={scrollToTop}
            className="p-3 rounded-full bg-yellow-400 hover:bg-yellow-500 text-black dark:bg-gray-200 dark:text-gray-900 shadow-lg transition"
            aria-label="Scroll to Top"
          >
            <FaArrowUp size={18} />
          </button>

          <button
            onClick={scrollToBottom}
            className="p-3 rounded-full bg-purple-600 hover:bg-purple-700 text-white dark:bg-gray-800 dark:text-white shadow-lg transition"
            aria-label="Scroll to Bottom"
          >
            <FaArrowDown size={18} />
          </button>
        </div>
      )}
    </>
  );
};

export default ScrollButtons;
