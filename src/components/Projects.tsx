
import { projects } from '../lib/data';
import { ExternalLink } from 'lucide-react';

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6 bg-gray-950/50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4 text-center">
          Projects
        </h2>
        <div className="w-16 h-1 bg-gradient-to-r from-emerald-400 to-cyan-400 mx-auto mb-4 rounded-full" />
        <p className="text-gray-500 text-center mb-12 text-sm">
          A selection of things I've built
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group p-6 rounded-2xl bg-gray-900/50 border border-gray-800/50 hover:border-emerald-500/30 transition-all duration-300 hover:-translate-y-1 flex flex-col"
            >
              {/* Icon header */}
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                  <ExternalLink
                    className="text-emerald-400"
                    size={18}
                  />
                </div>
              </div>

              <h3 className="text-lg font-semibold text-white mb-3 group-hover:text-emerald-400 transition-colors">
                {project.title}
              </h3>

              <p className="text-gray-400 text-sm leading-relaxed mb-5 flex-1 line-clamp-4">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 text-xs rounded-md bg-gray-800/60 text-gray-400 border border-gray-700/40"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
