import Link from 'next/link';
import { projects, categoryLabel, Category } from '@/lib/projects';

const categories: { key: Category; label: string }[] = [
  { key: 'installation', label: categoryLabel['installation'] },
  { key: 'ui-ux', label: categoryLabel['ui-ux'] },
  { key: 'frontend-motion', label: categoryLabel['frontend-motion'] },
  { key: 'web-app', label: categoryLabel['web-app'] },
];

const featuredProjects = projects.filter((p) => p.featured);

const experience = [
  {
    year: '2024',
    role: 'Placeholder Role',
    company: 'Placeholder Company',
    desc: 'Placeholder project experience description.',
  },
  {
    year: '2023',
    role: 'Placeholder Role',
    company: 'Placeholder Company',
    desc: 'Placeholder project experience description.',
  },
  {
    year: '2022',
    role: 'Placeholder Role',
    company: 'Placeholder Company',
    desc: 'Placeholder project experience description.',
  },
];

const awards = [
  { year: '2024', title: 'Placeholder Award Name', org: 'Awarding Organization' },
  { year: '2023', title: 'Placeholder Award Name', org: 'Awarding Organization' },
  { year: '2023', title: 'Placeholder Award Name', org: 'Awarding Organization' },
];

const patents = [
  { year: '2024', title: 'Placeholder Patent Title', number: 'CN000000000A' },
  { year: '2023', title: 'Placeholder Patent Title', number: 'CN000000000A' },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-screen flex flex-col justify-end px-6 pb-16 pt-32">
        <div className="max-w-5xl">
          <p className="font-mono text-xs text-white/40 tracking-widest uppercase mb-6">
            Interactive Designer & Developer
          </p>
          <h1 className="text-6xl md:text-8xl font-medium leading-none tracking-tight mb-8">
            Wu Danni
          </h1>
          <p className="text-lg md:text-xl text-white/50 max-w-xl leading-relaxed mb-12">
            {/* Replace with your tagline */}
            Crafting immersive interactive experiences — from TouchDesigner
            installations to web interfaces that move.
          </p>
          <div className="flex items-center gap-8">
            <Link
              href="/work"
              className="font-mono text-sm tracking-widest uppercase text-white border border-white/30 px-6 py-3 hover:bg-white hover:text-black transition-colors duration-200"
            >
              View Work
            </Link>
            <Link
              href="/about"
              className="font-mono text-sm tracking-widest uppercase text-white/50 hover:text-white transition-colors"
            >
              About me →
            </Link>
          </div>
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-8 right-6 flex items-center gap-2">
          <span className="font-mono text-xs text-white/20 tracking-widest uppercase">Scroll</span>
          <div className="w-8 h-px bg-white/20" />
        </div>
      </section>

      {/* Bio */}
      <section className="px-6 py-24 border-t border-white/10">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-16">
          <div className="md:col-span-2">
            <p className="font-mono text-xs text-white/40 tracking-widest uppercase mb-8">
              About
            </p>
            <p className="text-xl text-white/80 leading-relaxed mb-4">
              {/* Replace with your bio */}
              Placeholder bio — describe who you are and what you do. Highlight
              your unique background spanning TouchDesigner installations,
              UI/UX design, and frontend development.
            </p>
            <p className="text-base text-white/50 leading-relaxed">
              {/* Replace with second paragraph */}
              Second paragraph — your design philosophy, approach to interactive
              work, or notable collaborations and exhibitions.
            </p>
          </div>
          <div className="space-y-8">
            <div>
              <p className="font-mono text-xs text-white/30 tracking-widest uppercase mb-3">
                Based in
              </p>
              <p className="text-sm text-white/60">Placeholder City, China</p>
            </div>
            <div>
              <p className="font-mono text-xs text-white/30 tracking-widest uppercase mb-3">
                Available for
              </p>
              <p className="text-sm text-white/60">Freelance & Collaboration</p>
            </div>
            <div>
              <p className="font-mono text-xs text-white/30 tracking-widest uppercase mb-3">
                Education
              </p>
              <p className="text-sm text-white/60">Placeholder University</p>
              <p className="text-xs text-white/30 mt-1">Placeholder Major, 20XX</p>
            </div>
          </div>
        </div>
      </section>

      {/* What I do */}
      <section className="px-6 py-24 border-t border-white/10">
        <div className="max-w-5xl mx-auto">
          <p className="font-mono text-xs text-white/40 tracking-widest uppercase mb-12">
            Disciplines
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/10">
            {categories.map((cat) => (
              <Link
                key={cat.key}
                href={`/work?category=${cat.key}`}
                className="bg-[#0a0a0a] p-8 group hover:bg-white/5 transition-colors"
              >
                <div className="h-px w-8 bg-white/20 mb-8 group-hover:w-16 transition-all duration-300" />
                <p className="text-sm leading-snug text-white/70 group-hover:text-white transition-colors">
                  {cat.label}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Work */}
      <section className="px-6 py-24 border-t border-white/10">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center justify-between mb-12">
            <p className="font-mono text-xs text-white/40 tracking-widest uppercase">
              Selected Work
            </p>
            <Link
              href="/work"
              className="font-mono text-xs text-white/40 tracking-widest uppercase hover:text-white transition-colors"
            >
              All Projects →
            </Link>
          </div>
          <div className="space-y-px">
            {featuredProjects.map((project, i) => (
              <Link
                key={project.slug}
                href={`/work/${project.slug}`}
                className="group flex items-center justify-between py-6 border-b border-white/10 hover:border-white/30 transition-colors"
              >
                <div className="flex items-center gap-8">
                  <span className="font-mono text-xs text-white/20 w-6">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="text-base font-medium group-hover:opacity-60 transition-opacity mb-1">
                      {project.title}
                    </h3>
                    <p className="text-sm text-white/40">{project.shortDesc}</p>
                  </div>
                </div>
                <div className="flex items-center gap-6 shrink-0 ml-8">
                  <span className="font-mono text-xs text-white/30 hidden md:block">
                    {categoryLabel[project.category]}
                  </span>
                  <span className="font-mono text-xs text-white/20">{project.year}</span>
                  <span className="text-white/20 group-hover:text-white group-hover:translate-x-1 transition-all">
                    →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Experience */}
      <section className="px-6 py-24 border-t border-white/10">
        <div className="max-w-5xl mx-auto">
          <p className="font-mono text-xs text-white/40 tracking-widest uppercase mb-12">
            Experience
          </p>
          <div className="space-y-px">
            {experience.map((exp, i) => (
              <div key={i} className="flex gap-8 py-8 border-b border-white/10">
                <span className="font-mono text-xs text-white/30 w-12 shrink-0 pt-1">
                  {exp.year}
                </span>
                <div>
                  <p className="font-medium mb-1">{exp.role}</p>
                  <p className="font-mono text-xs text-white/40 tracking-wider uppercase mb-2">
                    {exp.company}
                  </p>
                  <p className="text-sm text-white/50 leading-relaxed">{exp.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards & Patents */}
      <section className="px-6 py-24 border-t border-white/10">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">
          {/* Awards */}
          <div>
            <p className="font-mono text-xs text-white/40 tracking-widest uppercase mb-10">
              Awards
            </p>
            <div className="space-y-px">
              {awards.map((award, i) => (
                <div key={i} className="flex gap-6 py-5 border-b border-white/10">
                  <span className="font-mono text-xs text-white/30 w-10 shrink-0 pt-0.5">
                    {award.year}
                  </span>
                  <div>
                    <p className="text-sm font-medium mb-1">{award.title}</p>
                    <p className="font-mono text-xs text-white/30">{award.org}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Patents */}
          <div>
            <p className="font-mono text-xs text-white/40 tracking-widest uppercase mb-10">
              Patents
            </p>
            <div className="space-y-px">
              {patents.map((patent, i) => (
                <div key={i} className="flex gap-6 py-5 border-b border-white/10">
                  <span className="font-mono text-xs text-white/30 w-10 shrink-0 pt-0.5">
                    {patent.year}
                  </span>
                  <div>
                    <p className="text-sm font-medium mb-1">{patent.title}</p>
                    <p className="font-mono text-xs text-white/30">{patent.number}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-24 border-t border-white/10">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-medium leading-none tracking-tight mb-8">
            Let&apos;s work together.
          </h2>
          <Link
            href="/contact"
            className="font-mono text-sm tracking-widest uppercase text-white/50 hover:text-white transition-colors"
          >
            Get in touch →
          </Link>
        </div>
      </section>
    </>
  );
}
