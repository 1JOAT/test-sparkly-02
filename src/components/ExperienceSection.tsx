
import { EXPERIENCES } from '../lib/portfolioData';
import type { SectionProps } from '../types';

export default function ExperienceSection({ id = 'experience', className = '' }: SectionProps) {
  return (
    <section id={id} className={`py-20 sm:py-28 bg-white ${className}`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-emerald-600 font-semibold tracking-wide uppercase text-sm mb-2">
            Work History
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900">
            Professional{' '}
            <span className="bg-gradient-to-r from-emerald-500 to-teal-500 bg-clip-text text-transparent">
              Experience
            </span>
          </h2>
          <p className="mt-4 text-gray-500 text-lg max-w-2xl mx-auto">
            Companies I've worked with and the impact I've made as a software engineer.
          </p>
          <div className="mt-4 w-20 h-1 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full mx-auto" />
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-emerald-400 via-teal-400 to-emerald-200 sm:-translate-x-px" />

          <div className="space-y-12">
            {EXPERIENCES.map((exp, index) => {
              const isLeft = index % 2 === 0;

              return (
                <div key={exp.id} className="relative">
                  {/* Timeline dot */}
                  <div className="absolute left-4 sm:left-1/2 w-4 h-4 rounded-full bg-emerald-500 ring-4 ring-white shadow-lg -translate-x-1/2 z-10 mt-6" />

                  {/* Card */}
                  <div
                    className={`ml-12 sm:ml-0 sm:w-[calc(50%-2rem)] ${
                      isLeft ? 'sm:mr-auto sm:pr-0' : 'sm:ml-auto sm:pl-0'
                    }`}
                  >
                    <div className="group p-6 rounded-2xl bg-gray-50 ring-1 ring-gray-200 hover:ring-emerald-200 hover:shadow-xl hover:shadow-emerald-50 transition-all duration-300">
                      {/* Header */}
                      <div className="flex items-start justify-between gap-3 mb-3">
                        <div>
                          <h3 className="text-lg font-bold text-gray-900 group-hover:text-emerald-600 transition-colors">
                            {exp.role}
                          </h3>
                          <p className="text-emerald-600 font-semibold text-sm">
                            {exp.company}
                          </p>
                        </div>
                        {exp.endDate === 'Present' && (
                          <span className="flex-shrink-0 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs font-semibold">
                            <span className="relative flex h-2 w-2">
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                            </span>
                            Current
                          </span>
                        )}
                      </div>

                      {/* Date & Location */}
                      <div className="flex flex-wrap items-center gap-3 mb-4 text-sm text-gray-500">
                        <span className="inline-flex items-center gap-1.5">
                          <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                          {exp.startDate} — {exp.endDate}
                        </span>
                        {exp.location && (
                          <span className="inline-flex items-center gap-1.5">
                            <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                              <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                            {exp.location}
                          </span>
                        )}
                      </div>

                      {/* Description */}
                      <p className="text-gray-600 text-sm leading-relaxed mb-4">
                        {exp.description}
                      </p>

                      {/* Highlights */}
                      {exp.highlights.length > 0 && (
                        <ul className="space-y-2 mb-4">
                          {exp.highlights.map((highlight, i) => (
                            <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                              <svg className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                              </svg>
                              {highlight}
                            </li>
                          ))}
                        </ul>
                      )}

                      {/* Tags */}
                      <div className="flex flex-wrap gap-2">
                        {exp.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-1 rounded-md bg-white text-gray-600 text-xs font-medium ring-1 ring-gray-200 group-hover:ring-emerald-200 group-hover:text-emerald-700 transition-colors"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Timeline end dot */}
          <div className="absolute left-4 sm:left-1/2 -bottom-2 w-3 h-3 rounded-full bg-emerald-200 ring-4 ring-white -translate-x-1/2" />
        </div>

        {/* Summary bar */}
        <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: 'Companies', value: `${EXPERIENCES.length}`, color: 'from-emerald-500 to-teal-500' },
            { label: 'Years Active', value: '2+', color: 'from-blue-500 to-cyan-500' },
            { label: 'Roles Held', value: `${EXPERIENCES.length}`, color: 'from-purple-500 to-indigo-500' },
            { label: 'Technologies Used', value: `${new Set(EXPERIENCES.flatMap(e => e.tags)).size}+`, color: 'from-amber-500 to-orange-500' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="text-center p-5 rounded-2xl bg-gray-50 hover:bg-emerald-50 transition-colors"
            >
              <p className={`text-3xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
                {stat.value}
              </p>
              <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
  