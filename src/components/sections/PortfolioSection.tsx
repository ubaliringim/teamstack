import React, { useState, useMemo } from 'react';
import { ProjectCard, Button } from '../ui';
import { projects } from '../../data/projects';
import { Project } from '../../types';
import { cn } from '../../utils/cn';

const PortfolioSection: React.FC = () => {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'featured' | 'recent' | 'client'>('featured');

  // Extract unique categories from projects
  const categories = useMemo(() => {
    const cats = new Set<string>();
    projects.forEach(project => {
      project.technologies.forEach(tech => {
        if (['React', 'Vue.js', 'Next.js'].includes(tech)) cats.add('web');
        if (['React Native', 'Flutter', 'iOS', 'Android'].includes(tech)) cats.add('mobile');
        if (['AWS', 'Azure', 'Docker', 'Kubernetes'].includes(tech)) cats.add('cloud');
        if (['Python', 'TensorFlow', 'Machine Learning', 'AI'].includes(tech)) cats.add('ai');
        if (['E-commerce', 'Healthcare', 'Finance', 'Education'].some(domain => 
          project.title.toLowerCase().includes(domain.toLowerCase()) || 
          project.description.toLowerCase().includes(domain.toLowerCase())
        )) {
          if (project.title.toLowerCase().includes('ecommerce') || project.title.toLowerCase().includes('e-commerce')) cats.add('ecommerce');
          if (project.title.toLowerCase().includes('healthcare') || project.title.toLowerCase().includes('health')) cats.add('healthcare');
          if (project.title.toLowerCase().includes('fintech') || project.title.toLowerCase().includes('banking')) cats.add('fintech');
          if (project.title.toLowerCase().includes('education') || project.title.toLowerCase().includes('learning')) cats.add('education');
        }
      });
    });
    return ['all', ...Array.from(cats)];
  }, []);

  const categoryLabels: Record<string, string> = {
    all: 'All Projects',
    web: 'Web Applications',
    mobile: 'Mobile Apps',
    cloud: 'Cloud Solutions',
    ai: 'AI & ML',
    ecommerce: 'E-commerce',
    healthcare: 'Healthcare',
    fintech: 'FinTech',
    education: 'Education'
  };

  // Filter and sort projects
  const filteredAndSortedProjects = useMemo(() => {
    let filtered = projects;

    // Apply category filter
    if (selectedFilter !== 'all') {
      filtered = projects.filter(project => {
        const techString = project.technologies.join(' ').toLowerCase();
        const projectString = (project.title + ' ' + project.description).toLowerCase();
        
        switch (selectedFilter) {
          case 'web':
            return ['react', 'vue.js', 'next.js', 'web'].some(tech => techString.includes(tech));
          case 'mobile':
            return ['react native', 'flutter', 'ios', 'android', 'mobile'].some(tech => techString.includes(tech));
          case 'cloud':
            return ['aws', 'azure', 'docker', 'kubernetes', 'cloud'].some(tech => techString.includes(tech));
          case 'ai':
            return ['python', 'tensorflow', 'machine learning', 'ai', 'ml'].some(tech => techString.includes(tech));
          case 'ecommerce':
            return projectString.includes('ecommerce') || projectString.includes('e-commerce') || projectString.includes('retail');
          case 'healthcare':
            return projectString.includes('healthcare') || projectString.includes('health') || projectString.includes('medical');
          case 'fintech':
            return projectString.includes('fintech') || projectString.includes('banking') || projectString.includes('financial');
          case 'education':
            return projectString.includes('education') || projectString.includes('learning') || projectString.includes('academy');
          default:
            return true;
        }
      });
    }

    // Apply sorting
    return filtered.sort((a, b) => {
      switch (sortBy) {
        case 'featured':
          if (a.featured && !b.featured) return -1;
          if (!a.featured && b.featured) return 1;
          return 0;
        case 'recent':
          // Sort by project ID as a proxy for recency (newer projects have later IDs)
          return b.id.localeCompare(a.id);
        case 'client':
          return a.client.localeCompare(b.client);
        default:
          return 0;
      }
    });
  }, [selectedFilter, sortBy]);

  const featuredProjects = projects.filter(p => p.featured);
  const totalProjects = projects.length;
  const completedProjects = projects.length; // All projects in our data are completed

  return (
    <section id="portfolio" className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16 px-4 sm:px-0">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 sm:mb-6">
            Our <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Portfolio</span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed mb-6 sm:mb-8">
            Explore our successful projects and see how we've helped businesses transform their digital presence 
            and achieve their goals through innovative software solutions.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 md:gap-8 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-blue-600 mb-1 sm:mb-2">{totalProjects}+</div>
              <div className="text-xs sm:text-sm text-gray-600">Projects Completed</div>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-purple-600 mb-1 sm:mb-2">100%</div>
              <div className="text-xs sm:text-sm text-gray-600">Client Satisfaction</div>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-green-600 mb-1 sm:mb-2">{featuredProjects.length}</div>
              <div className="text-xs sm:text-sm text-gray-600">Featured Projects</div>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="flex flex-col xl:flex-row items-center justify-between mb-8 sm:mb-12 space-y-4 xl:space-y-0 px-4 sm:px-0">
          {/* Category Filter */}
          <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-2 w-full xl:w-auto">
            <div className="flex items-center space-x-2">
              <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
              </svg>
              <span className="text-sm font-medium text-gray-700 hidden sm:inline">Filter:</span>
            </div>
            <div className="flex flex-wrap gap-2 justify-center sm:justify-start">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedFilter(category)}
                  className={cn(
                    'px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all duration-200',
                    selectedFilter === category
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                      : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
                  )}
                >
                  {categoryLabels[category] || category}
                </button>
              ))}
            </div>
          </div>

          {/* Sort and View Controls */}
          <div className="flex items-center space-x-3 sm:space-x-4">
            {/* Sort Dropdown */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'featured' | 'recent' | 'client')}
              className="px-3 py-2 border border-gray-200 rounded-lg text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              aria-label="Sort projects"
            >
              <option value="featured">Featured First</option>
              <option value="recent">Most Recent</option>
              <option value="client">By Client</option>
            </select>

            {/* View Mode Toggle */}
            <div className="flex items-center space-x-2 bg-white border border-gray-200 rounded-lg p-1">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={cn(
                  'p-2 rounded-md transition-all duration-200',
                  viewMode === 'grid'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-gray-500 hover:text-gray-700'
                )}
                aria-label="Grid view"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('list')}
                className={cn(
                  'p-2 rounded-md transition-all duration-200',
                  viewMode === 'list'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-gray-500 hover:text-gray-700'
                )}
                aria-label="List view"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Projects Grid/List */}
        <div className={cn(
          'transition-all duration-300',
          viewMode === 'grid' 
            ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8'
            : 'space-y-4 sm:space-y-6'
        )}>
          {filteredAndSortedProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              className={cn(
                'transition-all duration-300',
                viewMode === 'list' && 'max-w-none'
              )}
            />
          ))}
        </div>

        {/* No projects found */}
        {filteredAndSortedProjects.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No projects found</h3>
            <p className="text-gray-600 mb-6">Try selecting a different category or view all projects.</p>
            <Button
              variant="outline"
              onClick={() => setSelectedFilter('all')}
            >
              View All Projects
            </Button>
          </div>
        )}

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-white rounded-2xl p-8 md:p-12 shadow-lg border border-gray-100">
            <div className="flex items-center justify-center mb-6">
              <div className="flex items-center space-x-2">
                <svg className="w-6 h-6 text-yellow-500 fill-current" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                <svg className="w-6 h-6 text-yellow-500 fill-current" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                <svg className="w-6 h-6 text-yellow-500 fill-current" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                <svg className="w-6 h-6 text-yellow-500 fill-current" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                <svg className="w-6 h-6 text-yellow-500 fill-current" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              </div>
            </div>
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              Ready to Start Your Project?
            </h3>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              Join our satisfied clients and let us help you build something amazing. 
              Every great project starts with a conversation.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <Button
                variant="primary"
                size="lg"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="group"
              >
                Start Your Project
                <svg className="ml-2 w-5 h-5 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Learn About Our Process
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;