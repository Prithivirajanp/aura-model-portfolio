import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { PortfolioCard } from '../components/PortfolioCard';
import { Project, MOCK_PROJECTS } from '../types';
import { api } from '../services/api';

const categories = ['All', 'TV Ads', 'Fashion', 'Jewelry Ads', 'Clothing Ads', 'Commercials'];

export const Portfolio = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const data = await api.getProjects();
        setProjects(data);
      } catch (error) {
        console.warn('API fetch failed, falling back to mock data.', error);
        setProjects(MOCK_PROJECTS);
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, []);

  const filteredProjects = activeCategory === 'All' 
    ? projects 
    : projects.filter(p => p.category === activeCategory);

  return (
    <div className="pt-32 pb-32 px-6">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-24">
          <h2 className="text-gold text-xs font-bold uppercase tracking-[0.4em] mb-6">
            The Collection
          </h2>
          <h1 className="text-5xl md:text-7xl font-serif font-bold mb-12">
            Work <span className="italic">Showcase</span>
          </h1>
          
          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-4 md:gap-8">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`text-[10px] uppercase tracking-widest font-bold pb-2 border-b-2 transition-all duration-300 ${
                  activeCategory === cat ? 'border-gold text-gold' : 'border-transparent text-muted hover:text-gold'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <PortfolioCard key={project.id} project={project} index={index} />
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-32">
            <p className="text-muted italic">No projects found in this category.</p>
          </div>
        )}
      </div>
    </div>
  );
};
