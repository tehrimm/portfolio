import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { ProjectCard } from '../components/projects/ProjectCard';
import { PROJECTS, PROJECT_CATEGORIES } from '../data/projects';

export function ProjectsPage({ theme, onNavigate }) {
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return PROJECTS.filter((p) => {
      const matchesCat = categoryFilter === 'All' || p.category === categoryFilter;
      const matchesSearch =
        !query ||
        p.title.toLowerCase().includes(query) ||
        p.tagline.toLowerCase().includes(query) ||
        p.stack.some((s) => s.toLowerCase().includes(query));
      return matchesCat && matchesSearch;
    });
  }, [categoryFilter, searchQuery]);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 animate-fade-in">
      <div className="max-w-2xl mb-10">
        <p
          className="font-mono text-xs uppercase tracking-[0.2em] mb-2"
          style={{ color: theme.secondary }}
        >
          Portfolio Archive
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-bold text-white mb-3">
          Projects & Case Studies
        </h1>
        <p className="text-zinc-400">
          Explore the Hidden Pantry case study, the Memories interactive web
          experience, and the portfolio itself. More projects will appear here
          as they are ready to share.
        </p>
      </div>

      {/* Search & Filters */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-stretch md:items-center mb-10">
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search projects or tech..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-white/30"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {PROJECT_CATEGORIES.map((cat) => {
            const active = categoryFilter === cat;
            return (
              <button
                key={cat}
                onClick={() => setCategoryFilter(cat)}
                className={`px-3.5 py-2 rounded-xl text-xs font-medium border transition-all ${
                  active
                    ? 'text-white border-transparent'
                    : 'text-zinc-400 border-white/10 bg-white/[0.02] hover:text-white'
                }`}
                style={active ? { backgroundColor: theme.primary } : undefined}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            theme={theme}
            onSelect={(id) => onNavigate('project', id)}
          />
        ))}
      </div>

      {filteredProjects.length === 0 && (
        <div className="text-center py-20 text-zinc-500 font-mono text-sm">
          No projects match your filter. Try clearing the search.
        </div>
      )}
    </section>
  );
}
