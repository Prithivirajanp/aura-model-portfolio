import React, { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Hero } from '../components/Hero';
import { PortfolioCard } from '../components/PortfolioCard';
import { Project, Brand } from '../types';
import { Link } from 'react-router-dom';
import { ArrowRight, Play, Sparkles, Video, Instagram, Zap } from 'lucide-react';
import { api } from '../services/api';




export const Home = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [brands, setBrands] = useState<Brand[]>([]);
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [projectsData, brandsData, profileData] = await Promise.all([
          api.getProjects(),
          api.getBrands(),
          api.getProfile()
        ]);
        setProjects(projectsData);
        setBrands(brandsData);
        setProfile(profileData);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    if (videoRef.current) {
      // Explicitly tell the browser to load and play the video when the profile updates
      videoRef.current.load();
      const playPromise = videoRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch(error => {
          console.log("Autoplay prevents execution, user must interact first:", error);
        });
      }
    }
  }, [profile?.home_video]);

  return (
    <div className="pt-0">
      <Hero />

      {/* Brands Section */}
      <section className="py-24 border-y border-white/5 bg-surface/30">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-center text-[10px] uppercase tracking-[0.4em] text-muted mb-12">
            Featured Collaborations
          </p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24">
            {brands.map(brand => (
              <div
                key={brand.id}
                className="relative group cursor-pointer flex items-center justify-center grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-700"
              >
                <img
                  src={brand.logo}
                  alt={brand.name}
                  className="h-16 md:h-24 max-w-[200px] object-contain group-hover:scale-105 group-hover:opacity-30 group-hover:blur-[1px] transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-visible">
                  <span className="text-xs md:text-sm font-bold uppercase tracking-widest text-gold px-6 py-2 bg-black/80 backdrop-blur-md rounded-full border border-white/10 opacity-0 scale-90 translate-y-4 group-hover:scale-100 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 drop-shadow-xl whitespace-nowrap">
                    {brand.name}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Work Showcase */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <h2 className="text-gold text-xs font-bold uppercase tracking-[0.4em] mb-4">
                Selected Works
              </h2>
              <h3 className="text-4xl md:text-6xl font-serif font-bold">
                Cinematic <span className="italic">Showcase</span>
              </h3>
            </div>
            <Link to="/portfolio" className="flex items-center gap-2 text-gold text-xs font-bold uppercase tracking-widest hover:gap-4 transition-all duration-300">
              Explore All <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {projects.map((project, index) => (
              <PortfolioCard key={project.id} project={project} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* AI Advertisement Section */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gold/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
            >
              <h2 className="text-gold text-xs font-bold uppercase tracking-[0.4em] mb-6">
                The Future of Content
              </h2>
              <h3 className="text-4xl md:text-6xl font-serif font-bold mb-8 leading-tight">
                AI Powered <br />
                <span className="gold-gradient italic">Video Production</span>
              </h3>
              <p className="text-muted text-lg mb-12 font-light leading-relaxed">
                Create professional brand ads using AI-powered video production. From concept to delivery, we leverage cutting-edge technology to tell your brand's story.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center shrink-0">
                    <Sparkles size={20} className="text-gold" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm mb-1">AI Product Ads</h4>
                    <p className="text-muted text-xs">Stunning visuals for your products.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center shrink-0">
                    <Video size={20} className="text-gold" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm mb-1">Instagram Reels</h4>
                    <p className="text-muted text-xs">Engaging vertical content for social.</p>
                  </div>
                </div>
              </div>

              <Link to="/create-ai-ad" className="gold-button inline-block">
                Create AI Ad
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="relative aspect-square rounded-2xl overflow-hidden glass p-4"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-gold/20 to-transparent opacity-50 z-10 pointer-events-none" />
              <video
                ref={videoRef}
                src={profile?.home_video || "https://assets.mixkit.co/videos/preview/mixkit-fashion-model-posing-in-a-gold-dress-34411-large.mp4"}
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-full object-cover rounded-xl opacity-60 group-hover:opacity-100 transition-opacity duration-700"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 bg-surface/20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <Zap size={40} className="text-gold mx-auto mb-12 opacity-50" />
          <h3 className="text-3xl md:text-5xl font-serif italic font-light leading-tight mb-12">
            "Working with Aura elevated our campaign to a global standard. The blend of professional modeling and AI innovation is truly unique."
          </h3>
          <div className="flex items-center justify-center gap-4">
            <div className="w-12 h-12 rounded-full bg-gold/20 overflow-hidden">
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah" alt="Client" />
            </div>
            <div className="text-left">
              <p className="font-bold text-sm">Sarah Jenkins</p>
              <p className="text-gold text-[10px] uppercase tracking-widest">Creative Director, Luxe Jewelry</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-32 px-6 text-center border-t border-white/5">
        <h2 className="text-gold text-xs font-bold uppercase tracking-[0.4em] mb-6">
          Ready to Start?
        </h2>
        <h3 className="text-4xl md:text-7xl font-serif font-bold mb-12">
          Let's Create <span className="italic">Something</span> Iconic
        </h3>
        <Link to="/contact" className="gold-button scale-125">
          Start a Campaign
        </Link>
      </section>
    </div>
  );
};
