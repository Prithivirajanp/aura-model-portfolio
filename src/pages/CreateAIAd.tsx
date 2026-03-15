import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Upload, CheckCircle2 } from 'lucide-react';
import { api } from '../services/api';

export const CreateAIAd = () => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    clientName: '',
    brandName: '',
    email: '',
    adType: 'Product Ad',
    description: '',
    deadline: '',
    budget: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.generateAIAd(formData);
      setSubmitted(true);
    } catch (error) {
      console.error('Error submitting AI ad request:', error);
      alert('Failed to submit request. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  if (submitted) {
    return (
      <div className="pt-32 pb-32 px-6 min-h-screen flex items-center justify-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full glass p-12 rounded-3xl text-center"
        >
          <div className="w-20 h-20 bg-gold/20 rounded-full flex items-center justify-center mx-auto mb-8">
            <CheckCircle2 size={40} className="text-gold" />
          </div>
          <h2 className="text-3xl font-serif font-bold mb-4">Request Received</h2>
          <p className="text-muted mb-8">Our team will review your brand details and get back to you within 24 hours with a concept proposal.</p>
          <button 
            onClick={() => setSubmitted(false)}
            className="gold-button w-full"
          >
            New Request
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-32 px-6">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-16">
          <h2 className="text-gold text-xs font-bold uppercase tracking-[0.4em] mb-6">
            Start a Campaign
          </h2>
          <h1 className="text-4xl md:text-6xl font-serif font-bold mb-8">
            Request <span className="italic">AI Ad</span>
          </h1>
          <p className="text-muted max-w-2xl mx-auto font-light">
            Fill out the form below with your brand details. Our AI production team will craft a cinematic advertisement tailored to your vision.
          </p>
        </header>

        <form onSubmit={handleSubmit} className="glass p-8 md:p-12 rounded-3xl space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest font-bold text-muted ml-1">Client Name</label>
              <input 
                type="text" 
                name="clientName"
                value={formData.clientName}
                onChange={handleChange}
                required
                className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 outline-none focus:border-gold/50 transition-all"
                placeholder="Your Name"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest font-bold text-muted ml-1">Brand Name</label>
              <input 
                type="text" 
                name="brandName"
                value={formData.brandName}
                onChange={handleChange}
                required
                className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 outline-none focus:border-gold/50 transition-all"
                placeholder="Company Name"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest font-bold text-muted ml-1">Email Address</label>
              <input 
                type="email" 
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 outline-none focus:border-gold/50 transition-all"
                placeholder="email@brand.com"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest font-bold text-muted ml-1">Ad Type</label>
              <select 
                name="adType"
                value={formData.adType}
                onChange={handleChange}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 outline-none focus:border-gold/50 transition-all appearance-none"
              >
                <option className="bg-bg">Product Ad</option>
                <option className="bg-bg">Clothing Ad</option>
                <option className="bg-bg">Jewelry Ad</option>
                <option className="bg-bg">Beauty Ad</option>
                <option className="bg-bg">Instagram Ad</option>
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest font-bold text-muted ml-1">Campaign Description</label>
            <textarea 
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={4}
              required
              className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 outline-none focus:border-gold/50 transition-all resize-none"
              placeholder="Tell us about your vision, target audience, and key brand message..."
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest font-bold text-muted ml-1">Deadline</label>
              <input 
                type="date" 
                name="deadline"
                value={formData.deadline}
                onChange={handleChange}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 outline-none focus:border-gold/50 transition-all"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest font-bold text-muted ml-1">Budget Range</label>
              <input 
                type="text" 
                name="budget"
                value={formData.budget}
                onChange={handleChange}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 outline-none focus:border-gold/50 transition-all"
                placeholder="e.g. $5,000 - $10,000"
              />
            </div>
          </div>

          <div className="p-8 border-2 border-dashed border-white/10 rounded-2xl flex flex-col items-center justify-center gap-4 hover:border-gold/30 transition-all cursor-pointer group">
            <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-gold/10 transition-all">
              <Upload size={24} className="text-muted group-hover:text-gold" />
            </div>
            <p className="text-xs font-bold uppercase tracking-widest text-muted group-hover:text-gold">Upload Product Image</p>
            <p className="text-[10px] text-muted/50">PNG, JPG up to 10MB</p>
          </div>

          <button 
            type="submit"
            disabled={loading}
            className="gold-button w-full flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Submitting...' : 'Submit Request'} <Send size={16} />
          </button>
        </form>
      </div>
    </div>
  );
};
