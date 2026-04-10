import Link from 'next/link';
import { notFound } from 'next/navigation';
import { projects, categoryLabel } from '@/lib/projects';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return { title: `${project.title} — Your Name` };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const currentIndex = projects.findIndex((p) => p.slug === slug);
  const nextProject = projects[currentIndex + 1] ?? projects[0];

  return (
    <div className="pt-24">
      {/* Hero */}
      <section className="px-6 py-16 border-b border-white/10">
        <div className="max-w-5xl mx-auto">
          <Link
            href="/work"
            className="font-mono text-xs text-white/30 tracking-widest uppercase hover:text-white transition-colors mb-12 inline-block"
          >
            ← Back to Work
          </Link>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
            <div>
              <p className="font-mono text-xs text-white/40 tracking-widest uppercase mb-4">
                {categoryLabel[project.category]} — {project.year}
              </p>
              <h1 className="text-4xl md:text-6xl font-medium leading-none tracking-tight">
                {project.title}
              </h1>
            </div>
            <div className="flex gap-2 flex-wrap md:justify-end">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="font-mono text-xs text-white/40 border border-white/20 px-3 py-1"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Thumbnail / Media */}
      <section className="px-6 py-12">
        <div className="max-w-5xl mx-auto">
          <div className="aspect-video bg-white/5 flex items-center justify-center">
            <span className="font-mono text-xs text-white/20 tracking-widest uppercase">
              Project Media Placeholder
            </span>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="px-6 py-12 border-t border-white/10">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="md:col-span-2">
            <p className="font-mono text-xs text-white/40 tracking-widest uppercase mb-6">
              Overview
            </p>
            <p className="text-lg text-white/70 leading-relaxed">
              {/* Replace with project overview */}
              This is a placeholder overview for {project.title}. Describe the
              project goals, context, and what makes it unique. What problem
              were you solving? Who was it for?
            </p>
          </div>
          <div className="space-y-8">
            <div>
              <p className="font-mono text-xs text-white/30 tracking-widest uppercase mb-2">
                Role
              </p>
              <p className="text-sm text-white/60">Placeholder Role</p>
            </div>
            <div>
              <p className="font-mono text-xs text-white/30 tracking-widest uppercase mb-2">
                Year
              </p>
              <p className="text-sm text-white/60">{project.year}</p>
            </div>
            <div>
              <p className="font-mono text-xs text-white/30 tracking-widest uppercase mb-2">
                Tools
              </p>
              <p className="text-sm text-white/60">{project.tags.join(', ')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="px-6 py-12 border-t border-white/10">
        <div className="max-w-5xl mx-auto">
          <p className="font-mono text-xs text-white/40 tracking-widest uppercase mb-12">
            Process
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/10">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="bg-[#0a0a0a] p-8">
                <p className="font-mono text-xs text-white/20 tracking-widest uppercase mb-4">
                  Step {String(n).padStart(2, '0')}
                </p>
                <div className="aspect-video bg-white/5 mb-4 flex items-center justify-center">
                  <span className="font-mono text-xs text-white/15">Process Image</span>
                </div>
                <p className="text-sm text-white/50 leading-relaxed">
                  Placeholder description for this process step.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Next Project */}
      <section className="border-t border-white/10">
        <Link
          href={`/work/${nextProject.slug}`}
          className="group flex items-center justify-between px-6 py-12 hover:bg-white/5 transition-colors"
        >
          <div>
            <p className="font-mono text-xs text-white/30 tracking-widest uppercase mb-3">
              Next Project
            </p>
            <p className="text-2xl md:text-4xl font-medium group-hover:opacity-60 transition-opacity">
              {nextProject.title}
            </p>
          </div>
          <span className="text-3xl text-white/20 group-hover:text-white group-hover:translate-x-2 transition-all">
            →
          </span>
        </Link>
      </section>
    </div>
  );
}
