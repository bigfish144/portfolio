'use client';

import { useState } from 'react';
import { projects, categoryLabel, Category } from '@/lib/projects';
import ProjectCard from '@/components/ProjectCard';

const filters: { key: Category | 'all'; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'installation', label: categoryLabel['installation'] },
  { key: 'ui-ux', label: categoryLabel['ui-ux'] },
  { key: 'frontend-motion', label: categoryLabel['frontend-motion'] },
  { key: 'web-app', label: categoryLabel['web-app'] },
];

export default function WorkPage() {
  const [active, setActive] = useState<Category | 'all'>('all');

  const filtered =
    active === 'all' ? projects : projects.filter((p) => p.category === active);

  return (
    <div className="px-6 pt-32 pb-24">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-16">
          <p className="font-mono text-xs text-white/40 tracking-widest uppercase mb-4">
            Portfolio
          </p>
          <h1 className="text-5xl md:text-7xl font-medium leading-none tracking-tight">
            Work
          </h1>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 mb-12">
          {filters.map((f) => (
            <button
              key={f.key}
              onClick={() => setActive(f.key)}
              className={`font-mono text-xs tracking-widest uppercase px-4 py-2 border transition-colors duration-200 ${
                active === f.key
                  ? 'border-white text-white bg-white/10'
                  : 'border-white/20 text-white/40 hover:border-white/40 hover:text-white/70'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Count */}
        <p className="font-mono text-xs text-white/30 tracking-widest uppercase mb-8">
          {filtered.length} project{filtered.length !== 1 ? 's' : ''}
        </p>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/10">
          {filtered.map((project, i) => (
            <div key={project.slug} className="bg-[#0a0a0a]">
              <ProjectCard project={project} index={i} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
