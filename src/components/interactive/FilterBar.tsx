import { useState, useEffect } from 'react';

interface Project {
  slug: string;
  category: string;
  title: string;
  image: string;
  techStack: string[];
  href: string;
}

interface FilterBarProps {
  categories: string[];
  projects: Project[];
  allLabel?: string;
}

export default function FilterBar({ categories, projects, allLabel = 'All' }: FilterBarProps) {
  const [activeFilter, setActiveFilter] = useState<string>('all');

  // Read initial filter from URL on mount
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const category = params.get('category');
    if (category && categories.includes(category)) {
      setActiveFilter(category);
    }
  }, [categories]);

  // Update URL when filter changes
  const handleFilterChange = (category: string) => {
    setActiveFilter(category);
    
    const params = new URLSearchParams(window.location.search);
    if (category === 'all') {
      params.delete('category');
    } else {
      params.set('category', category);
    }
    
    const newUrl = `${window.location.pathname}${params.toString() ? '?' + params.toString() : ''}`;
    window.history.pushState({}, '', newUrl);
  };

  // Handle browser back/forward buttons
  useEffect(() => {
    const handlePopState = () => {
      const params = new URLSearchParams(window.location.search);
      const category = params.get('category');
      setActiveFilter(category && categories.includes(category) ? category : 'all');
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [categories]);

  // Filter projects
  const filteredProjects = activeFilter === 'all'
    ? projects
    : projects.filter(p => p.category === activeFilter);

  return (
    <>
      {/* Filter buttons */}
      <div className="flex flex-wrap gap-3 mb-12">
        <button
          onClick={() => handleFilterChange('all')}
          className={`px-4 py-2 text-sm font-mono uppercase tracking-wider transition-colors ${
            activeFilter === 'all'
              ? 'bg-accent text-bg'
              : 'bg-bg-subtle text-text-muted hover:text-text'
          }`}
        >
          {allLabel} ({projects.length})
        </button>
        {categories.map((category) => {
          const count = projects.filter(p => p.category === category).length;
          return (
            <button
              key={category}
              onClick={() => handleFilterChange(category)}
              className={`px-4 py-2 text-sm font-mono uppercase tracking-wider transition-colors ${
                activeFilter === category
                  ? 'bg-accent text-bg'
                  : 'bg-bg-subtle text-text-muted hover:text-text'
              }`}
            >
              {category} ({count})
            </button>
          );
        })}
      </div>

      {/* Projects grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
        {filteredProjects.map((project) => (
          <a
            key={project.slug}
            href={project.href}
            className="group block"
          >
            <div className="aspect-video bg-bg-subtle mb-4 overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="space-y-2">
              <p className="text-xs font-mono uppercase tracking-wider text-text-muted">
                {project.category}
              </p>
              <h3 className="text-xl font-display text-text group-hover:text-accent transition-colors">
                {project.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.techStack.slice(0, 3).map((tech) => (
                  <span
                    key={tech}
                    className="text-xs font-mono px-2 py-1 bg-bg-subtle text-text-muted"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </a>
        ))}
      </div>

      {/* Empty state */}
      {filteredProjects.length === 0 && (
        <div className="text-center py-16">
          <p className="text-text-muted">No projects found in this category.</p>
        </div>
      )}
    </>
  );
}
