import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Ruler, Briefcase, Globe, Instagram, Twitter, Youtube } from 'lucide-react';

const stats = [
  { label: "Height", value: "5'10\" / 178cm", icon: Ruler },
  { label: "Location", value: "New York / Paris", icon: MapPin },
  { label: "Experience", value: "8+ Years", icon: Briefcase },
  { label: "Languages", value: "English, French", icon: Globe },
];

export const ModelProfile = () => {
  return (
    <div className="pt-32 pb-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="relative aspect-[4/5] rounded-3xl overflow-hidden"
          >
            <img 
              src="https://picsum.photos/seed/model-hero/1000/1250" 
              alt="Aura Model"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-bg via-transparent to-transparent opacity-60" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >
            <h2 className="text-gold text-xs font-bold uppercase tracking-[0.4em] mb-6">
              The Face of Aura
            </h2>
            <h1 className="text-5xl md:text-7xl font-serif font-bold mb-8">
              Aura <span className="italic">Vance</span>
            </h1>
            <p className="text-muted text-lg mb-12 font-light leading-relaxed">
              A professional advertisement model with a cinematic presence. Aura has collaborated with the world's most prestigious fashion and jewelry houses, bringing a unique blend of elegance and modern energy to every campaign.
            </p>

            <div className="grid grid-cols-2 gap-8 mb-12">
              {stats.map((stat, index) => (
                <div key={index} className="flex gap-4">
                  <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center shrink-0">
                    <stat.icon size={20} className="text-gold" />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-muted font-bold">{stat.label}</p>
                    <p className="text-sm font-bold">{stat.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-6">
              <a href="#" className="text-muted hover:text-gold transition-colors"><Instagram size={24} /></a>
              <a href="#" className="text-muted hover:text-gold transition-colors"><Twitter size={24} /></a>
              <a href="#" className="text-muted hover:text-gold transition-colors"><Youtube size={24} /></a>
            </div>
          </motion.div>
        </div>

        {/* Brand Collaborations */}
        <section className="mb-32">
          <h3 className="text-center text-gold text-xs font-bold uppercase tracking-[0.4em] mb-16">
            Brand Collaborations
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
              <div key={i} className="aspect-square glass rounded-2xl overflow-hidden group p-4">
                <img 
                  src={`https://picsum.photos/seed/brand-${i}/400/400`} 
                  alt="Collab"
                  className="w-full h-full object-cover rounded-xl opacity-50 group-hover:opacity-100 transition-all duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
            ))}
          </div>
        </section>

        {/* Press Mentions */}
        <section className="py-24 border-y border-white/5">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div>
              <h4 className="font-serif italic text-2xl mb-4">Vogue</h4>
              <p className="text-muted text-xs font-light italic">"The new face of cinematic advertising."</p>
            </div>
            <div>
              <h4 className="font-serif italic text-2xl mb-4">Harper's Bazaar</h4>
              <p className="text-muted text-xs font-light italic">"Redefining the model portfolio for the AI era."</p>
            </div>
            <div>
              <h4 className="font-serif italic text-2xl mb-4">Elle</h4>
              <p className="text-muted text-xs font-light italic">"A unique blend of luxury and technology."</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
