"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import Image from "next/image";

const GallerySection = () => {
  const [selectedCategory, setSelectedCategory] = useState("escenas");
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const categories = [
    { id: "escenas", label: "ESCENAS" },
    { id: "arte", label: "ARTE" },
    { id: "reparto", label: "REPARTO" },
  ];

  const galleryItems = [
    {
      id: 1,
      title: "Blade Runner 2049",
      category: "escenas",
      image: "/1.webp",
      color: "from-blue-600 to-purple-800",
    },
    {
      id: 2,
      title: "Character Study",
      category: "arte",
      image: "/2.webp",
      color: "from-gray-600 to-gray-800",
    },
    {
      id: 3,
      title: "Neon Dreams",
      category: "escenas",
      image: "/3.webp",
      color: "from-pink-600 to-red-600",
    },
    {
      id: 4,
      title: "Joi Portrait",
      category: "reparto",
      image: "/4.webp",
      color: "from-cyan-500 to-blue-600",
    },
    {
      id: 5,
      title: "City Landscape",
      category: "arte",
      image: "/1.webp",
      color: "from-orange-600 to-red-700",
    },
    {
      id: 6,
      title: "K Portrait",
      category: "reparto",
      image: "/2.webp",
      color: "from-purple-600 to-pink-600",
    },
  ];

  const filteredItems = galleryItems.filter(
    (item) => item.category === selectedCategory
  );

  return (
    <section className="min-h-screen py-20 px-4 relative">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center mb-16"
        >
          <h2 className="blade-title text-4xl md:text-6xl text-[#00d4ff] mb-8">
            GALERIA
          </h2>

          {/* Category filters */}
          <div className="flex justify-center space-x-8 mb-12">
            {categories.map((category) => (
              <motion.button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`blade-text text-lg tracking-wider transition-all duration-300 relative py-2 px-4 ${
                  selectedCategory === category.id
                    ? "text-[#ff6b35] blade-glow-orange"
                    : "text-white/60 hover:text-white"
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {category.label}
                {selectedCategory === category.id && (
                  <motion.div
                    layoutId="activeCategory"
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#ff6b35] blade-glow-orange"
                  />
                )}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Gallery Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative group cursor-pointer"
                onClick={() => setSelectedImage(item.id)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div
                  className={`aspect-square bg-gradient-to-br ${item.color} rounded-lg blade-border relative overflow-hidden`}
                >
                  {/* Actual image */}
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-black/20" />

                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="blade-text text-white font-semibold text-lg mb-2">
                        {item.title}
                      </h3>
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-[#00d4ff] rounded-full blade-pulse" />
                        <span className="blade-text text-white/70 text-sm">
                          Click to expand
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Tech UI elements */}
                  <div className="absolute top-4 left-4">
                    <div className="w-8 h-8 border border-[#00d4ff]/50 bg-[#0a0e1a]/80 flex items-center justify-center">
                      <div className="w-3 h-3 bg-[#00d4ff] blade-pulse" />
                    </div>
                  </div>

                  <div className="absolute top-4 right-4">
                    <div className="blade-text text-[#00d4ff] text-xs opacity-60">
                      {String(item.id).padStart(2, "0")}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Modal for expanded view */}
        <AnimatePresence>
          {selectedImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
              onClick={() => setSelectedImage(null)}
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                className="relative max-w-4xl w-full aspect-video bg-gradient-to-br from-blue-600 to-purple-800 rounded-lg blade-border overflow-hidden"
                onClick={(e) => e.stopPropagation()}
              >
                {(() => {
                  const selectedItem = galleryItems.find(
                    (item) => item.id === selectedImage
                  );
                  return selectedItem ? (
                    <>
                      <Image
                        src={selectedItem.image}
                        alt={selectedItem.title}
                        fill
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                        <span className="blade-text text-white text-2xl bg-black/50 px-4 py-2 rounded">
                          {selectedItem.title}
                        </span>
                      </div>
                    </>
                  ) : null;
                })()}

                <button
                  onClick={() => setSelectedImage(null)}
                  className="absolute top-4 right-4 w-8 h-8 border border-white/30 bg-black/50 text-white flex items-center justify-center hover:bg-white/10 transition-colors"
                >
                  ×
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Background decorative elements */}
      <div className="absolute top-20 left-10 w-32 h-32 border border-[#00d4ff]/20 rotate-45" />
      <div className="absolute bottom-20 right-10 w-24 h-24 border border-[#ff6b35]/20 rotate-12" />
    </section>
  );
};

export default GallerySection;
