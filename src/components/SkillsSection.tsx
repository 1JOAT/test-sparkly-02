import { useState } from 'react';
import { SKILLS } from '../lib/portfolioData';
import type { SectionProps, Skill } from '../types';

type Category = 'all' | Skill['category'];

const CATEGORY_TABS: { label: string; value: Category; icon: string }[] = [
  { label: 'All Skills', value: 'all', icon: '✨' },
  { label: 'Frontend', value: 'frontend', icon: '🎨' },
  { label: 'Backend', value: 'backend', icon: '⚙️' },
  { label: 'Tools', value: 'tools', icon: '🛠️' },
  { label: 'Wellness', value: 'wellness', icon: '🌿' },
];

function SkillBar({ skill, index }: { skill: Skill; index: number }) {
  const colorMap: Record<Skill['category'], { bar: string; bg: string; text: string }> = {
    frontend: {
      bar: 'bg-gradient-to-r from-blue-500 to-cyan-500',
      bg: 'bg-blue-50',
      text: 'text-blue-700',
    },
    backend: {
      bar: 'bg-gradient-to-r from-purple-500 to-indigo-500',
      bg: 'bg-purple-50',
      text: 'text-purple-700',
    },
    tools: {
      bar: 'bg-gradient-to-r from-amber-500 to-orange-500',
      bg: 'bg-amber-50',
      text: 'text-amber-700',
    },
    wellness: {
      bar: 'bg-gradient-to-r from-emerald-500 to-teal-500',
      bg: 'bg-emerald-50',
      text: 'text-emerald-700',
    },
  };

  const colors = colorMap[skill.category];

  return (
    <div
      className="group p-4 rounded-xl hover:bg-gray-50 transition-all duration-300"
      style={{ animationDelay: `${index * 60}ms` }}
    >
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-3">
          <span
            className={`inline-flex items-center justify-center w-8 h-8 rounded-lg text-xs font-bold ${colors.bg} ${colors.text}`}
          >
            {skill.name.slice(0, 2).toUpperCase()}
          </span>
          <span className="font-semibold text-gray-800 text-sm sm:text-base">
            {skill.name}
          </span>
        </div>
        <span className={`text-sm font-bold ${colors.text}`}>{skill.level}%</span>
      </div>
      <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full ${colors.bar} transition-all duration-1000 ease-out`}
          style={{ width: `${skill.level}%` }}
        />
      </div>
    </div>
  );
}

function SkillCard({ skill, index }: { skill: Skill; index: number }) {
  const colorMap: Record<Skill['category'], { ring: string; bg: string; text: string; glow: string }> = {
    frontend: {
      ring: 'ring-blue-200 group-hover:ring-blue-400',
      bg: 'bg-blue-500',
      text: 'text-blue-600',
      glow: 'group-hover:shadow-blue-100',
    },
    backend: {
      ring: 'ring-purple-200 group-hover:ring-purple-400',
      bg: 'bg-purple-500',
      text: 'text-purple-600',
      glow: 'group-hover:shadow-purple-100',
    },
    tools: {
      ring: 'ring-amber-200 group-hover:ring-amber-400',
      bg: 'bg-amber-500',
      text: 'text-amber-600',
      glow: 'group-hover:shadow-amber-100',
    },
    wellness: {
      ring: 'ring-emerald-200 group-hover:ring-emerald-400',
      bg: 'bg-emerald-500',
      text: 'text-emerald-600',
      glow: 'group-hover:shadow-emerald-100',
    },
  };

  const colors = colorMap[skill.category];

  return (
    <div
      className={`group relative p-5 rounded-2xl bg-white ring-1 ${colors.ring} shadow-sm hover:shadow-xl ${colors.glow} transition-all duration-300 cursor-default`}
      style={{ animationDelay: `${index * 50}ms` }}
    >
      {/* Circular progress indicator */}
      <div className="flex items-center gap-4">
        <div className="relative w-14 h-14 flex-shrink-0">
          <svg className="w-14 h-14 -rotate-90" viewBox="0 0 56 56">
            <circle
              cx="28"
              cy="28"
              r="24"
              fill="none"
              stroke="currentColor"
              strokeWidth="4"
              className="text-gray-100"
            />
            <circle
              cx="28"
              cy="28"
              r="24"
              fill="none"
              stroke="currentColor"
              strokeWidth="4"
              strokeLinecap="round"
              className={colors.text}
              strokeDasharray={`${(skill.level / 100) * 150.8} 150.8`}
              style={{ transition: 'stroke-dasharray 1s ease-out' }}
            />
          </svg>
          <span className={`absolute inset-0 flex items-center justify-center text-xs font-bold ${colors.text}`}>
            {skill.level}
          </span>
        </div>
        <div>
          <h3 className="font-semibold text-gray-900 group-hover:text-gray-800 transition-colors">
            {skill.name}
          </h3>
          <p className="text-xs text-gray-400 capitalize mt-0.5">{skill.category}</p>
        </div>
      </div>

      {/* Bottom progress bar */}
      <div className="mt-4 h-1.5 bg-gray-100 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full ${colors.bg} transition-all duration-1000 ease-out`}
          style={{ width: `${skill.level}%` }}
        />
      </div>
    </div>
  );
}

export default function SkillsSection({ id = 'skills', className = '' }: SectionProps) {
  const [activeCategory, setActiveCategory] = useState<Category>('all');
  const [viewMode, setViewMode] = useState<'cards' | 'bars'>('cards');

  const filteredSkills =
    activeCategory === 'all'
      ? SKILLS
      : SKILLS.filter((s) => s.category === activeCategory);

  return (
    <section id={id} className={`py-20 sm:py-28 bg-gray-50 ${className}`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-14">
          <p className="text-emerald-600 font-semibold tracking-wide uppercase text-sm mb-2">
            Skills & Expertise
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900">
            What I{' '}
            <span className="bg-gradient-to-r from-emerald-500 to-teal-500 bg-clip-text text-transparent">
              Bring to the Table
            </span>
          </h2>
          <p className="mt-4 text-gray-500 max-w-2xl mx-auto text-lg">
            A blend of technical prowess and wellness wisdom — because the best
            products are built by balanced people.
          </p>
          <div className="mt-4 w-20 h-1 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full mx-auto" />
        </div>

        {/* Controls Row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-10">
          {/* Category Tabs */}
          <div className="flex flex-wrap justify-center gap-2">
            {CATEGORY_TABS.map((tab) => (
              <button
                key={tab.value}
                onClick={() => setActiveCategory(tab.value)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeCategory === tab.value
                    ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-200'
                    : 'bg-white text-gray-600 hover:bg-emerald-50 hover:text-emerald-700 ring-1 ring-gray-200'
                }`}
              >
                <span className="text-base">{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </div>

          {/* View Toggle */}
          <div className="flex items-center gap-1 bg-white rounded-lg p-1 ring-1 ring-gray-200">
            <button
              onClick={() => setViewMode('cards')}
              className={`p-2 rounded-md transition-all ${
                viewMode === 'cards'
                  ? 'bg-emerald-100 text-emerald-700'
                  : 'text-gray-400 hover:text-gray-600'
              }`}
              aria-label="Card view"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
              </svg>
            </button>
            <button
              onClick={() => setViewMode('bars')}
              className={`p-2 rounded-md transition-all ${
                viewMode === 'bars'
                  ? 'bg-emerald-100 text-emerald-700'
                  : 'text-gray-400 hover:text-gray-600'
              }`}
              aria-label="Bar view"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

        {/* Skills Grid / List */}
        {viewMode === 'cards' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredSkills.map((skill, i) => (
              <SkillCard key={skill.name} skill={skill} index={i} />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-1 bg-white rounded-2xl p-4 ring-1 ring-gray-200 shadow-sm">
            {filteredSkills.map((skill, i) => (
              <SkillBar key={skill.name} skill={skill} index={i} />
            ))}
          </div>
        )}

        {/* Summary Stats */}
        <div className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: 'Frontend Skills', count: SKILLS.filter((s) => s.category === 'frontend').length, color: 'from-blue-500 to-cyan-500' },
            { label: 'Backend Skills', count: SKILLS.filter((s) => s.category === 'backend').length, color: 'from-purple-500 to-indigo-500' },
            { label: 'Tools', count: SKILLS.filter((s) => s.category === 'tools').length, color: 'from-amber-500 to-orange-500' },
            { label: 'Wellness', count: SKILLS.filter((s) => s.category === 'wellness').length, color: 'from-emerald-500 to-teal-500' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="text-center p-5 rounded-2xl bg-white ring-1 ring-gray-100 shadow-sm hover:shadow-md transition-shadow"
            >
              <p className={`text-3xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
                {stat.count}
              </p>
              <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
