import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { api } from '../services/api';

export const Gallery = () => {
  const [images, setImages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGallery = async () => {
      try {
        const data = await api.getGallery();
        setImages(data);
      } catch (err) {
        console.error("Failed to fetch gallery", err);
      } finally {
        setLoading(false);
      }
    };
    fetchGallery();
  }, []);

  return (
    <div className="pt-32 pb-32 px-6">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-24">
          <h2 className="text-gold text-xs font-bold uppercase tracking-[0.4em] mb-6">
            Visual Journey
          </h2>
          <h1 className="text-5xl md:text-7xl font-serif font-bold mb-12">
            Media <span className="italic">Gallery</span>
          </h1>
        </header>

        {loading ? (
          <div className="text-center py-20 text-muted">Loading visual journey...</div>
        ) : images.length === 0 ? (
          <div className="text-center py-20 text-muted italic">Gallery is currently empty.</div>
        ) : (
          <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
            {images.map((img, i) => (
              <motion.div
                key={img.id || i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: Math.min(i, 10) * 0.05 }}
                className="relative group overflow-hidden rounded-2xl bg-surface break-inside-avoid"
              >
                <img
                  src={img.image_url}
                  alt={img.caption || "Gallery"}
                  className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bg/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                  <p className="text-[10px] uppercase tracking-widest font-bold text-gold">{img.caption}</p>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
