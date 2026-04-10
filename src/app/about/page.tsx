const skills = [
  { category: 'Interactive', items: ['TouchDesigner', 'GLSL Shaders', 'Kinect / Depth Sensors', 'OSC / MIDI', 'Generative Systems'] },
  { category: 'UI / UX', items: ['Figma', 'User Research', 'Prototyping', 'Design Systems', 'Usability Testing'] },
  { category: 'Frontend', items: ['React / Next.js', 'TypeScript', 'Three.js / WebGL', 'GSAP', 'Framer Motion'] },
  { category: 'Motion', items: ['After Effects', 'Lottie', 'CSS Animation', 'SVG Animation', 'Spline'] },
];

const experience = [
  { year: '2024', role: 'Placeholder Role', company: 'Company Name', desc: 'Placeholder description.' },
  { year: '2023', role: 'Placeholder Role', company: 'Company Name', desc: 'Placeholder description.' },
  { year: '2022', role: 'Placeholder Role', company: 'Company Name', desc: 'Placeholder description.' },
];

export default function AboutPage() {
  return (
    <div className="px-6 pt-32 pb-24">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-24">
          <p className="font-mono text-xs text-white/40 tracking-widest uppercase mb-4">
            About
          </p>
          <h1 className="text-5xl md:text-7xl font-medium leading-none tracking-tight mb-16">
            Your Name
          </h1>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <div className="space-y-4">
              <p className="text-lg text-white/70 leading-relaxed">
                {/* Replace with your bio */}
                Placeholder bio — who you are, what you do, and what drives you.
                Describe your background in interactive design, your approach to
                projects, and what kind of work you love most.
              </p>
              <p className="text-lg text-white/70 leading-relaxed">
                Second paragraph. Mention your experience with TouchDesigner,
                your passion for the intersection of code and design, and any
                notable collaborations or exhibitions.
              </p>
            </div>
            <div className="aspect-square bg-white/5 flex items-center justify-center">
              <span className="font-mono text-xs text-white/20 tracking-widest uppercase">
                Photo Placeholder
              </span>
            </div>
          </div>
        </div>

        {/* Skills */}
        <div className="mb-24 border-t border-white/10 pt-16">
          <p className="font-mono text-xs text-white/40 tracking-widest uppercase mb-12">
            Skills & Tools
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/10">
            {skills.map((group) => (
              <div key={group.category} className="bg-[#0a0a0a] p-6">
                <p className="font-mono text-xs text-white/30 tracking-widest uppercase mb-4">
                  {group.category}
                </p>
                <ul className="space-y-2">
                  {group.items.map((item) => (
                    <li key={item} className="text-sm text-white/60">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Experience */}
        <div className="border-t border-white/10 pt-16">
          <p className="font-mono text-xs text-white/40 tracking-widest uppercase mb-12">
            Experience
          </p>
          <div className="space-y-px">
            {experience.map((exp) => (
              <div
                key={exp.year + exp.company}
                className="flex gap-8 py-8 border-b border-white/10"
              >
                <span className="font-mono text-xs text-white/30 w-12 shrink-0 pt-1">
                  {exp.year}
                </span>
                <div>
                  <p className="font-medium mb-1">{exp.role}</p>
                  <p className="font-mono text-xs text-white/40 tracking-wider uppercase mb-3">
                    {exp.company}
                  </p>
                  <p className="text-sm text-white/50 leading-relaxed">{exp.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
