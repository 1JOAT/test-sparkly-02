
import { Code2, Rocket, Users } from 'lucide-react';

const highlights = [
  {
    icon: Code2,
    title: 'Full-Stack Developer',
    description:
      'Proficient across the stack — from React & Next.js frontends to Go, Rust, and Node.js backends.',
  },
  {
    icon: Rocket,
    title: 'Builder & Shipper',
    description:
      'I love turning ideas into production-ready products. From CLI tools to blockchain explorers, I ship.',
  },
  {
    icon: Users,
    title: 'Team Player',
    description:
      'Experienced working in agile teams, contributing to codebases, and collaborating across disciplines.',
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4 text-center">
          About Me
        </h2>
        <div className="w-16 h-1 bg-gradient-to-r from-emerald-400 to-cyan-400 mx-auto mb-12 rounded-full" />

        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="text-gray-400 text-lg leading-relaxed">
            I'm Praise Oke, a software developer from Nigeria with a passion for
            building tools and platforms that solve real problems. I work across
            multiple languages and frameworks — Go, Rust, TypeScript, PHP — and
            I'm always exploring new technologies. Whether it's a developer CLI
            framework, a crypto tracking bot, or a full-stack SaaS, I bring the
            same energy: ship fast, build well, iterate always.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {highlights.map((item) => (
            <div
              key={item.title}
              className="group p-8 rounded-2xl bg-gray-900/50 border border-gray-800/50 hover:border-emerald-500/30 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center mb-5 group-hover:bg-emerald-500/20 transition-colors">
                <item.icon className="text-emerald-400" size={24} />
              </div>
              <h3 className="text-lg font-semibold text-white mb-3">
                {item.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
