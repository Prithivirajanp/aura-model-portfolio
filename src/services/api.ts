import { Project, Brand } from '../types';
import { supabase } from '../lib/supabase';

export const api = {
  async getProjects(): Promise<Project[]> {
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .order('id', { ascending: false });

    if (error) throw new Error(error.message);
    return data as Project[];
  },

  async getProject(id: string): Promise<Project> {
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .eq('id', id)
      .single();

    if (error) throw new Error(error.message);
    return data as Project;
  },

  async getGallery(): Promise<any[]> {
    const { data, error } = await supabase
      .from('gallery')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw new Error(error.message);
    return data || [];
  },

  async getBrands(): Promise<Brand[]> {
    const { data, error } = await supabase
      .from('brands')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw new Error(error.message);
    return data || [];
  },

  async getProfile(): Promise<any> {
    const { data, error } = await supabase
      .from('model_profile')
      .select('*')
      .limit(1)
      .single();

    // Return null if empty, we will handle default UI on the frontend
    if (error && error.code !== 'PGRST116') {
      throw new Error(error.message);
    }
    return data;
  },

  async submitContact(data: any): Promise<{ success: boolean; message: string }> {
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error('Failed to submit contact form');
    return response.json();
  },

  async generateAIAd(data: any): Promise<{ success: boolean; videoUrl: string; message: string }> {
    const response = await fetch('/api/ai-ads/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error('Failed to generate AI ad');
    return response.json();
  }
};
