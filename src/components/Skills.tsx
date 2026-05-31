
import { skillCategories } from '../lib/data';
import {
  Monitor,
  Server,
  Smartphone,
  Database,
  Wrench,
} from 'lucide-react';
import type { ReactNode } from 'react';

const iconMap: Record<string, ReactNode> = {
  'Frontend Development': <Monitor size={20} />,
  'Backend Development': <Server size={20} />,
  'Mobile Development': <Smartphone size={20} />,
  Databases: <Database size={20} />,
  'Tools & Version Control': <Wrench size={20} />,
};

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 bg-gray-950/50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4 text-center">
          Tech Stack
        </h2>
        <div className="w-16 h-1 bg-gradient-to-r from-emerald-400 to-cyan-400 mx-auto mb-12 rounded-full" />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((cat) => (
            <div
              key={cat.title}
              className="p-6 rounded-2xl bg-gray-900/50 border border-gray-800/50 hover:border-emerald-500/30 transition-all duration-300"
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                  {iconMap[cat.title] || <Monitor size={20} />}
                </div>
                <h3 className="text-white font-semibold">{cat.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 text-xs font-medium rounded-lg bg-gray-800/80 text-gray-300 border border-gray-700/50 hover:border-emerald-500/30 hover:text-emerald-400 transition-colors"
                  >
                    {skill}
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
