import React from 'react';
import { motion } from 'framer-motion';

export const Gallery = () => {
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

        <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.05 }}
              className="relative group overflow-hidden rounded-2xl bg-surface"
            >
              <img 
                src={`https://picsum.photos/seed/gallery-${i}/${i % 2 === 0 ? '800/1200' : '800/800'}`} 
                alt="Gallery"
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                <p className="text-[10px] uppercase tracking-widest font-bold text-gold">Campaign Shot • 2024</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
