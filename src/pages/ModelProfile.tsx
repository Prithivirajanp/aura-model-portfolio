import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Ruler, Briefcase, Globe, Instagram, Twitter, Youtube } from 'lucide-react';
import { api } from '../services/api';
import { Brand } from '../types';

export const ModelProfile = () => {
  const [brands, setBrands] = useState<Brand[]>([]);
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.getBrands().then(setBrands),
      api.getProfile().then(setProfile)
    ]).catch(console.error).finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen pt-32 pb-32 px-6 flex items-center justify-center">
        <div className="w-8 h-8 rounded-full border-2 border-gold border-t-transparent animate-spin"></div>
      </div>
    );
  }

  const stats = [
    { label: "Height", value: profile?.height || "5'10\" / 178cm", icon: Ruler },
    { label: "Location", value: profile?.location || "New York / Paris", icon: MapPin },
    { label: "Experience", value: profile?.experience || "8+ Years", icon: Briefcase },
    { label: "Languages", value: profile?.languages || "English, French", icon: Globe },
  ];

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
              src={profile?.hero_image || "https://picsum.photos/seed/model-hero/1000/1250"}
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
              {profile?.name ? (
                <>
                  {profile.name.split(' ')[0]} <span className="italic">{profile.name.split(' ').slice(1).join(' ')}</span>
                </>
              ) : (
                <>Aura <span className="italic">Vance</span></>
              )}
            </h1>
            <p className="text-muted text-lg mb-12 font-light leading-relaxed">
              {profile?.bio || "A professional advertisement model with a cinematic presence. Aura has collaborated with the world's most prestigious fashion and jewelry houses, bringing a unique blend of elegance and modern energy to every campaign."}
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
              <a href={profile?.instagram_url || "#"} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-gold transition-colors"><Instagram size={24} /></a>
              <a href={profile?.twitter_url || "#"} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-gold transition-colors"><Twitter size={24} /></a>
              <a href={profile?.youtube_url || "#"} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-gold transition-colors"><Youtube size={24} /></a>
            </div>
          </motion.div>
        </div>

        {/* Brand Collaborations */}
        <section className="mb-32">
          <h3 className="text-center text-gold text-xs font-bold uppercase tracking-[0.4em] mb-16">
            Brand Collaborations
          </h3>
          {brands.length === 0 ? (
            <p className="text-center text-muted italic">No brand collaborations to display.</p>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {brands.map(brand => (
                <div key={brand.id} className="aspect-square glass rounded-2xl overflow-hidden group p-4 flex items-center justify-center relative">
                  <img
                    src={brand.logo}
                    alt={brand.name}
                    className="w-full h-full object-cover rounded-xl opacity-50 group-hover:opacity-100 transition-all duration-500"
                  />
                  <div className="absolute bottom-2 left-0 right-0 text-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <p className="text-[10px] uppercase tracking-widest font-bold text-white drop-shadow-md">{brand.name}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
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
