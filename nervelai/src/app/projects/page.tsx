'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  SlidersHorizontal,
  Play,
  ArrowRight,
  ShoppingBag,
  Cpu,
  Clock,
  Sparkles,
  Filter,
  Check
} from 'lucide-react';
import { projects, categories, IoTProject } from '@/data/projects';

export default function ProjectsCatalogPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('All');

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesSearch =
        project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesCategory =
        selectedCategory === 'All' || project.category === selectedCategory;

      const matchesDifficulty =
        selectedDifficulty === 'All' || project.difficulty === selectedDifficulty;

      return matchesSearch && matchesCategory && matchesDifficulty;
    });
  }, [searchQuery, selectedCategory, selectedDifficulty]);

  return (
    <div className="min-h-screen bg-white text-gray-900 pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-nervel-700 text-xs font-semibold mb-3 border border-blue-200">
            <Cpu className="w-3.5 h-3.5 text-nervel-600" />
            <span>Interactive IoT Project Library</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-black text-gray-950 tracking-tight">
            Explore Virtual IoT Models
          </h1>
          <p className="mt-3 text-lg text-gray-600">
            Browse verified real-world IoT designs with instant in-browser simulation, components list with Amazon/Flipkart pricing, and step-by-step assembly guides.
          </p>
        </div>

        {/* Filter & Search Bar */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          {/* Search input */}
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search projects by name, sensor, or tag (e.g. PIR, ultrasonic, DHT11, plant)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3.5 rounded-2xl border border-gray-200 bg-gray-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-nervel-500/20 focus:border-nervel-500 text-sm transition-all shadow-sm"
            />
          </div>

          {/* Difficulty Dropdown */}
          <div className="flex items-center gap-2">
            <select
              value={selectedDifficulty}
              onChange={(e) => setSelectedDifficulty(e.target.value)}
              className="px-4 py-3.5 rounded-2xl border border-gray-200 bg-gray-50/50 text-sm font-medium text-gray-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-nervel-500/20"
            >
              <option value="All">All Levels</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>

            <Link
              href="/ai-generator"
              className="px-5 py-3.5 rounded-2xl bg-nervel-600 hover:bg-nervel-700 text-white text-sm font-semibold flex items-center gap-2 transition-colors shadow-lg shadow-nervel-600/20 whitespace-nowrap"
            >
              <Sparkles className="w-4 h-4" />
              <span>Prompt AI</span>
            </Link>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat.name;
            return (
              <button
                key={cat.name}
                onClick={() => setSelectedCategory(cat.name)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all whitespace-nowrap ${
                  isSelected
                    ? 'bg-gray-950 text-white shadow-md'
                    : 'bg-gray-100/80 text-gray-600 hover:bg-gray-200/80 hover:text-gray-900'
                }`}
              >
                <span>{cat.icon}</span>
                <span>{cat.name}</span>
                <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${isSelected ? 'bg-gray-800 text-gray-300' : 'bg-gray-200 text-gray-600'}`}>
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="group flex flex-col bg-white rounded-3xl border border-gray-200 hover:border-nervel-500/50 hover:shadow-2xl transition-all duration-300 overflow-hidden"
              >
                {/* Visual Header */}
                <div className="h-44 bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 p-6 flex flex-col justify-between text-white relative">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-blue-500/20 text-blue-300 border border-blue-400/30">
                      {project.category}
                    </span>
                    <span className="text-xs font-mono text-slate-400 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {project.duration}
                    </span>
                  </div>

                  <div>
                    <span className={`text-[10px] uppercase font-mono px-2 py-0.5 rounded font-bold ${
                      project.difficulty === 'Beginner'
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                        : project.difficulty === 'Intermediate'
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                        : 'bg-red-500/20 text-red-300 border border-red-500/30'
                    }`}>
                      {project.difficulty}
                    </span>
                    <h3 className="text-xl font-bold text-white mt-2 group-hover:text-blue-300 transition-colors">
                      {project.title}
                    </h3>
                  </div>
                </div>

                {/* Details */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-sm text-gray-600 line-clamp-3 leading-relaxed mb-4">
                      {project.description}
                    </p>

                    {/* Tag list */}
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {project.tags.slice(0, 4).map((tag, i) => (
                        <span key={i} className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-gray-100 text-gray-600">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-gray-100">
                    <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
                      <span>{project.components.length} Components</span>
                      <span className="font-semibold text-gray-900">{project.totalCost}</span>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <Link
                        href={`/simulator/${project.id}`}
                        className="py-2.5 px-3 rounded-xl bg-slate-950 hover:bg-slate-800 text-white text-xs font-semibold text-center transition-colors flex items-center justify-center gap-1.5"
                      >
                        <Play className="w-3.5 h-3.5 fill-current text-emerald-400" />
                        Simulate
                      </Link>
                      <Link
                        href={`/projects/${project.id}`}
                        className="py-2.5 px-3 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-900 text-xs font-semibold text-center transition-colors"
                      >
                        Build Details
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Empty state */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-20 bg-gray-50 rounded-3xl border border-dashed border-gray-200 mt-8">
            <Cpu className="w-12 h-12 text-gray-400 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-gray-900">No project matched your criteria</h3>
            <p className="text-sm text-gray-500 mt-1 max-w-md mx-auto">
              Want to build something unique? Our AI Generator will create a full circuit model from any concept prompt.
            </p>
            <Link
              href="/ai-generator"
              className="inline-flex items-center gap-2 mt-4 px-6 py-2.5 rounded-xl bg-nervel-600 text-white text-xs font-semibold hover:bg-nervel-700 transition-colors"
            >
              <Sparkles className="w-4 h-4" />
              Generate with AI
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
