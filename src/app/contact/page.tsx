import Link from 'next/link';

const links = [
  { label: 'Email', href: 'mailto:your@email.com', display: 'your@email.com' },
  { label: 'LinkedIn', href: '#', display: 'linkedin.com/in/yourname' },
  { label: 'GitHub', href: '#', display: 'github.com/yourname' },
  { label: 'Instagram', href: '#', display: '@yourhandle' },
];

export default function ContactPage() {
  return (
    <div className="px-6 pt-32 pb-24 min-h-screen flex flex-col">
      <div className="max-w-5xl mx-auto flex-1 flex flex-col justify-between">
        {/* Header */}
        <div>
          <p className="font-mono text-xs text-white/40 tracking-widest uppercase mb-4">
            Contact
          </p>
          <h1 className="text-5xl md:text-7xl font-medium leading-none tracking-tight mb-16">
            Let&apos;s talk.
          </h1>
          <p className="text-lg text-white/50 max-w-lg leading-relaxed mb-16">
            {/* Replace with your contact intro */}
            Open to collaborations, freelance projects, and full-time
            opportunities. Get in touch and let&apos;s see what we can build
            together.
          </p>

          {/* Primary CTA */}
          <Link
            href="mailto:your@email.com"
            className="inline-block font-mono text-sm tracking-widest uppercase text-white border border-white/30 px-8 py-4 hover:bg-white hover:text-black transition-colors duration-200 mb-24"
          >
            Send an Email
          </Link>
        </div>

        {/* Links */}
        <div className="border-t border-white/10 pt-12">
          <p className="font-mono text-xs text-white/40 tracking-widest uppercase mb-8">
            Find me here
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/10">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith('mailto') ? undefined : '_blank'}
                rel="noopener noreferrer"
                className="group bg-[#0a0a0a] flex items-center justify-between p-6 hover:bg-white/5 transition-colors"
              >
                <div>
                  <p className="font-mono text-xs text-white/30 tracking-widest uppercase mb-1">
                    {link.label}
                  </p>
                  <p className="text-sm text-white/60 group-hover:text-white transition-colors">
                    {link.display}
                  </p>
                </div>
                <span className="text-white/20 group-hover:text-white group-hover:translate-x-1 transition-all">
                  →
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
