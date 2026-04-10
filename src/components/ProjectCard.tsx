import Link from 'next/link';
import { Project, categoryLabel } from '@/lib/projects';

interface ProjectCardProps {
  project: Project;
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <Link href={`/work/${project.slug}`} className="group block">
      <article className="border border-white/10 hover:border-white/30 transition-colors duration-300">
        {/* Thumbnail */}
        <div className="aspect-video bg-white/5 group-hover:bg-white/10 transition-colors duration-300 relative overflow-hidden flex items-center justify-center">
          {project.thumbnail ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={project.thumbnail}
              alt={project.title}
              className="w-full h-full object-cover"
            />
          ) : (
            <span className="font-mono text-xs text-white/20 tracking-widest uppercase">
              Thumbnail Placeholder
            </span>
          )}
          <div className="absolute top-3 left-3">
            <span className="font-mono text-xs text-white/40 tracking-widest uppercase">
              {String(index + 1).padStart(2, '0')}
            </span>
          </div>
          {project.featured && (
            <div className="absolute top-3 right-3">
              <span className="font-mono text-xs text-white/60 tracking-widest uppercase border border-white/20 px-2 py-0.5">
                Featured
              </span>
            </div>
          )}
        </div>

        {/* Info */}
        <div className="p-5">
          <div className="flex items-start justify-between gap-4 mb-3">
            <h3 className="text-base font-medium leading-snug group-hover:opacity-60 transition-opacity">
              {project.title}
            </h3>
            <span className="font-mono text-xs text-white/40 shrink-0">{project.year}</span>
          </div>
          <p className="text-sm text-white/50 mb-4 leading-relaxed">{project.shortDesc}</p>
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs text-white/30 tracking-wider uppercase">
              {categoryLabel[project.category]}
            </span>
            <div className="flex gap-2 flex-wrap justify-end">
              {project.tags.slice(0, 2).map((tag) => (
                <span
                  key={tag}
                  className="font-mono text-xs text-white/30 bg-white/5 px-2 py-0.5"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </article>
    </Link>
  );
}
