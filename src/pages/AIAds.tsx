import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Sparkles, Video, Instagram, Zap, ArrowRight, Play } from 'lucide-react';

const services = [
  {
    title: "AI Product Ads",
    description: "Transform static product images into high-end cinematic commercials.",
    icon: Sparkles
  },
  {
    title: "AI Model Ads",
    description: "Integrate our professional models into your brand's AI generated environments.",
    icon: Video
  },
  {
    title: "AI Fashion Ads",
    description: "Showcase your latest collections with dynamic AI-powered fashion films.",
    icon: Zap
  },
  {
    title: "AI Social Media Ads",
    description: "Optimized vertical content for Instagram Reels, TikTok, and YouTube Shorts.",
    icon: Instagram
  }
];

const steps = [
  { number: "01", title: "Submit Product", description: "Upload your product images and brand guidelines." },
  { number: "02", title: "AI Concept", description: "Our AI generates unique advertisement concepts for your brand." },
  { number: "03", title: "Video Creation", description: "We produce high-end AI video content with cinematic quality." },
  { number: "04", title: "Delivery", description: "Receive your ready-to-use ads in multiple formats." }
];

export const AIAds = () => {
  return (
    <div className="pt-32 pb-32">
      {/* Hero */}
      <section className="px-6 mb-32">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-gold text-xs font-bold uppercase tracking-[0.4em] mb-6">
            Innovation in Motion
          </h2>
          <h1 className="text-5xl md:text-8xl font-serif font-bold mb-12 leading-tight">
            AI Powered <br />
            <span className="gold-gradient italic">Brand Advertising</span>
          </h1>
          <p className="text-muted text-lg md:text-xl max-w-3xl mx-auto font-light leading-relaxed mb-12">
            We combine professional modeling expertise with cutting-edge AI technology to deliver high-end, cinematic advertisements that capture attention and drive results.
          </p>
          <Link to="/create-ai-ad" className="gold-button scale-110">
            Request AI Ad
          </Link>
        </div>
      </section>

      {/* Services Grid */}
      <section className="px-6 py-32 bg-surface/30">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="glass p-10 rounded-2xl hover:border-gold/30 transition-all duration-500 group"
              >
                <div className="w-14 h-14 bg-gold/10 rounded-xl flex items-center justify-center mb-8 group-hover:bg-gold group-hover:text-bg transition-all duration-500">
                  <service.icon size={28} className="text-gold group-hover:text-bg" />
                </div>
                <h3 className="text-xl font-serif font-bold mb-4">{service.title}</h3>
                <p className="text-muted text-sm leading-relaxed">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="px-6 py-32">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-center text-gold text-xs font-bold uppercase tracking-[0.4em] mb-24">
            The Process
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                <span className="text-6xl font-serif font-bold text-gold/10 absolute -top-10 -left-4">
                  {step.number}
                </span>
                <div className="relative z-10">
                  <h4 className="text-lg font-bold mb-4">{step.title}</h4>
                  <p className="text-muted text-sm leading-relaxed">{step.description}</p>
                </div>
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-6 w-12 h-[1px] bg-gold/20" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-32 text-center border-t border-white/5">
        <h3 className="text-4xl md:text-6xl font-serif font-bold mb-12">
          Ready to <span className="italic">Innovate?</span>
        </h3>
        <Link to="/create-ai-ad" className="gold-button scale-125">
          Get Started Now
        </Link>
      </section>
    </div>
  );
};
