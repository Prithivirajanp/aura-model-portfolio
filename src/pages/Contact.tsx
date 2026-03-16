import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';
//import { api } from '../services/api';//
// import { api } from '../services/api'; // <--- We no longer need this if submitting directly to Supabase
import { supabase } from '../utils/supabaseClient'; // Adjust path as needed

export const Contact = () => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
    // We'll also add a state for potential error messages to give better feedback
  const [submissionError, setSubmissionError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',       // Corresponds to sender_name in Supabase
    email: '',       // Corresponds to sender_email in Supabase
    subject: 'General Inquiry',   // Corresponds to subject in Supabase
    message: ''       // Corresponds to message in Supabase
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSubmissionError(null); // Clear previous errors
    try {
      // Direct Supabase insertion
      const { error } = await supabase
        .from('contact_messages') // Your Supabase table name for contact messages
        .insert([
          {
            sender_name: formData.name,      // Map frontend 'name' to backend 'sender_name'
            sender_email: formData.email,    // Map frontend 'email' to backend 'sender_email'
            subject: formData.subject,
            message: formData.message,
            // If you have a recipient_profile_id column and need to link it, add it here:
            // recipient_profile_id: 'some-uuid-here',
          },
        ]);
              if (error) {
        throw error; // Throw the error so it's caught by the catch block
      }

      setSubmitted(true);
      // Clear form data on successful submission
      setFormData({
        name: '',
        email: '',
        subject: 'General Inquiry',
        message: ''
      });
      console.log('Message successfully submitted to Supabase!');

      } catch (error: any) { // Use 'any' for error type if not strictly defined
      console.error('Error submitting contact form:', error.message || error);
      // Set the error message to display to the user
      setSubmissionError(error.message || 'An unknown error occurred.');
      // Original alert for immediate feedback, but the error state is better for UI
      alert('Failed to send message. Please try again.');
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
          <h2 className="text-3xl font-serif font-bold mb-4">Message Sent</h2>
          <p className="text-muted mb-8">Thank you for reaching out. We will get back to you shortly to discuss your project.</p>
          <button 
            onClick={() => setSubmitted(false)}
            className="gold-button w-full"
          >
            Send Another Message
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-32 px-6">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-24">
          <h2 className="text-gold text-xs font-bold uppercase tracking-[0.4em] mb-6">
            Get in Touch
          </h2>
          <h1 className="text-5xl md:text-7xl font-serif font-bold mb-12">
            Contact <span className="italic">Us</span>
          </h1>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Info */}
          <div className="space-y-12">
            <div>
              <h3 className="text-2xl font-serif font-bold mb-8">Booking & Inquiries</h3>
              <p className="text-muted font-light leading-relaxed mb-12">
                Whether you're looking to book Aura for a campaign or interested in our AI advertisement services, we're here to help you create something iconic.
              </p>
            </div>

            <div className="space-y-8">
              <div className="flex gap-6">
                <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center shrink-0">
                  <Mail size={24} className="text-gold" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-muted font-bold mb-1">Email Address</p>
                  <p className="text-lg font-bold">hello@auramodel.com</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center shrink-0">
                  <Phone size={24} className="text-gold" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-muted font-bold mb-1">Phone Number</p>
                  <p className="text-lg font-bold">+1 (555) 123-4567</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center shrink-0">
                  <MapPin size={24} className="text-gold" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-muted font-bold mb-1">Office Location</p>
                  <p className="text-lg font-bold">New York, NY 10013</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="glass p-8 md:p-12 rounded-3xl space-y-8">
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest font-bold text-muted ml-1">Full Name</label>
              <input 
                type="text" 
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 outline-none focus:border-gold/50 transition-all"
                placeholder="John Doe"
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
                placeholder="john@example.com"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest font-bold text-muted ml-1">Subject</label>
              <select 
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 outline-none focus:border-gold/50 transition-all appearance-none"
              >
                <option className="bg-bg">General Inquiry</option>
                <option className="bg-bg">Booking Request</option>
                <option className="bg-bg">AI Ad Service</option>
                <option className="bg-bg">Collaboration</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest font-bold text-muted ml-1">Message</label>
              <textarea 
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={5}
                required
                className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 outline-none focus:border-gold/50 transition-all resize-none"
                placeholder="How can we help you?"
              />
            </div>

            <button 
              type="submit"
              disabled={loading}
              className="gold-button w-full flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Sending...' : 'Send Message'} <Send size={16} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
