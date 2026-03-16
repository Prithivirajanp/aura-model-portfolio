// src/pages/CreateAIAd.tsx

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Upload, CheckCircle2 } from 'lucide-react';
import { supabase } from '../utils/supabaseClient'; // Make sure this path is correct
import { v4 as uuidv4 } from 'uuid'; // npm install uuid @types/uuid

export const CreateAIAd = () => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submissionError, setSubmissionError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    clientName: '',
    brandName: '',
    email: '',
    adType: 'Product Ad',
    description: '',
    deadline: '',
    budget: ''
  });

  const [productImage, setProductImage] = useState<File | null>(null); // State for the selected image file
  const [uploadingImage, setUploadingImage] = useState(false); // State for image upload progress

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSubmissionError(null);

    let imageUrl: string | null = null; // To store the URL of the uploaded image

    try {
      // --- Step 1: Upload Image to Supabase Storage (if a file is selected) ---
      if (productImage) {
        setUploadingImage(true);
        const fileExtension = productImage.name.split('.').pop();
        const fileName = `${uuidv4()}.${fileExtension}`; // Generate a unique filename
        const filePath = `product-ad-images/${fileName}`; // Path inside your bucket (e.g., 'product-ad-images/image.jpg')

        const { error: uploadError } = await supabase.storage
          .from('ai-ad-client-assets') // <--- YOUR SUPABASE BUCKET NAME HERE (e.g., 'product-images')
          .upload(filePath, productImage, {
            cacheControl: '3600', // Cache for 1 hour
            upsert: false,        // Don't overwrite existing files
          });

        if (uploadError) {
          throw uploadError;
        }

        // Get the public URL of the uploaded image
        const { data: publicUrlData } = supabase.storage
          .from('ai-ad-client-assets') // <--- YOUR SUPABASE BUCKET NAME HERE
          .getPublicUrl(filePath);

        if (publicUrlData) {
          imageUrl = publicUrlData.publicUrl;
        } else {
          throw new Error('Could not get public URL for uploaded image after upload.');
        }
        setUploadingImage(false);
      }

      // --- Step 2: Insert Form Data (including image URL if available) to Supabase Database ---
      const { error: dbError } = await supabase
        .from('ai_ad_requests') // The name of your new Supabase table
        .insert([
          {
            client_name: formData.clientName,
            brand_name: formData.brandName,
            client_email: formData.email,
            ad_type: formData.adType,
            description: formData.description,
            deadline: formData.deadline || null, // Ensure deadline is null if empty string
            budget: formData.budget,
            product_image_url: imageUrl, // Store the uploaded image's public URL
          },
        ]);

      if (dbError) {
        throw dbError; // Propagate the error to the catch block
      }

      console.log('Supabase insertion successful. Setting `submitted` state to true.'); // Console log for debugging
      setSubmitted(true); // <--- THIS WILL NOW SHOW THE SUCCESS MESSAGE!
      
      // Clear form data on successful submission
      setFormData({
        clientName: '', brandName: '', email: '', adType: 'Product Ad',
        description: '', deadline: '', budget: ''
      });
      setProductImage(null); // Clear selected image
      console.log('AI Ad Request submitted successfully to Supabase!');

    } catch (error: any) {
      console.error('Error submitting AI ad request:', error.message || error);
      setSubmissionError(error.message || 'An unknown error occurred.');
      alert('Failed to submit request. Please try again.'); // Keep alert for immediate feedback
    } finally {
      setLoading(false);
      setUploadingImage(false); // Ensure this is reset even if upload failed
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setProductImage(e.target.files[0]);
    } else {
      setProductImage(null);
    }
  };

  // --- Part 1: SUCCESS MESSAGE RENDERING HERE ---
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

  // --- Main Form Rendering (only if not submitted) ---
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
                // --- Part 3: Datepicker Visibility Fix ---
                className="w-full bg-white/10 border border-white/30 rounded-xl px-6 py-4 outline-none focus:border-gold/50 transition-all text-white"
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

          {/* --- Part 2: Image Upload Field --- */}
          {/* The actual hidden file input element */}
          <input
            type="file"
            id="productImageUpload"
            name="productImage"
            accept="image/png, image/jpeg, image/webp" // Specify accepted file types
            onChange={handleImageChange}
            style={{ display: 'none' }} // Hide the default file input
          />

          {/* The clickable UI for the file input. Now linked via htmlFor */}
          <label htmlFor="productImageUpload" className="p-8 border-2 border-dashed border-white/10 rounded-2xl flex flex-col items-center justify-center gap-4 hover:border-gold/30 transition-all cursor-pointer group">
            <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-gold/10 transition-all">
              <Upload size={24} className="text-muted group-hover:text-gold" />
            </div>
            <p className="text-xs font-bold uppercase tracking-widest text-muted group-hover:text-gold">
              {productImage ? `Selected: ${productImage.name}` : 'Upload Product Image'}
            </p>
            <p className="text-[10px] text-muted/50">PNG, JPG, WEBP up to 10MB</p>
            {productImage && (
              <img
                src={URL.createObjectURL(productImage)} // Display a preview of the selected image
                alt="Selected Product"
                className="mt-4 max-w-full h-auto rounded-lg"
                style={{ maxHeight: '150px' }}
              />
            )}
          </label>

          <button 
            type="submit"
            disabled={loading || uploadingImage} // Disable button if loading or uploading image
            className="gold-button w-full flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {(loading || uploadingImage) ? 'Submitting...' : 'Submit Request'} <Send size={16} />
          </button>

          {/* Display submission error message to the user */}
          {submissionError && (
            <p style={{ color: 'red', marginTop: '10px', textAlign: 'center' }}>
              Error: {submissionError}
            </p>
          )}

        </form>
      </div>
    </div>
  );
};