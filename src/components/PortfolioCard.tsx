import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Project } from '../types';

interface PortfolioCardProps {
  project: Project;
  index: number;
}

export const PortfolioCard: React.FC<PortfolioCardProps> = ({ project, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      className="group relative aspect-[3/4] overflow-hidden bg-surface"
    >
      <img 
        src={project.thumbnail} 
        alt={project.title}
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-70 group-hover:opacity-100"
        referrerPolicy="no-referrer"
      />
      
      <div className="absolute inset-0 bg-gradient-to-t from-bg via-transparent to-transparent opacity-80" />
      
      <div className="absolute bottom-0 left-0 right-0 p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
        <p className="text-gold text-[10px] font-bold uppercase tracking-widest mb-2">
          {project.category}
        </p>
        <h3 className="text-2xl font-serif font-bold mb-4">
          {project.title}
        </h3>
        
        <div className="flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <p className="text-muted text-xs font-medium">
            {project.brand} • {project.year}
          </p>
          <Link 
            to={`/portfolio/${project.id}`}
            className="w-10 h-10 rounded-full border border-gold/30 flex items-center justify-center text-gold hover:bg-gold hover:text-bg transition-all duration-300"
          >
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>
    </motion.div>
  );
};
