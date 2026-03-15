import { Project, Brand } from '../types';

export const api = {
  async getProjects(): Promise<Project[]> {
    const response = await fetch('/api/projects');
    if (!response.ok) throw new Error('Failed to fetch projects');
    return response.json();
  },

  async getProject(id: string): Promise<Project> {
    const response = await fetch(`/api/projects/${id}`);
    if (!response.ok) throw new Error('Failed to fetch project');
    return response.json();
  },

  async getBrands(): Promise<Brand[]> {
    const response = await fetch('/api/brands');
    if (!response.ok) throw new Error('Failed to fetch brands');
    return response.json();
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
