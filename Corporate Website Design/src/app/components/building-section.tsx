import { motion } from 'motion/react';
import { Code, Ruler, Palette, GitBranch } from 'lucide-react';

export function BuildingSection() {
  const feedItems = [
    {
      icon: Code,
      date: '2026.03.28',
      category: 'System Architecture',
      title: 'Modular Grid Framework v2.4',
      description: 'New 12-column mathematical grid system with golden ratio proportions. Tested across 47 breakpoint scenarios.',
      tags: ['Grid Theory', 'Proportions', 'Responsive']
    },
    {
      icon: Ruler,
      date: '2026.03.25',
      category: 'Typography',
      title: 'Hierarchical Scale Analysis',
      description: 'Research on optimal type scales for brand authority. Comparing modular (1.25) vs golden (1.618) progressions.',
      tags: ['Type Systems', 'Hierarchy', 'Research']
    },
    {
      icon: Palette,
      date: '2026.03.22',
      category: 'Color Science',
      title: 'Perceptual Color Mapping',
      description: 'OKLCH color space implementation for consistent luminosity. Technical documentation for systematic palette generation.',
      tags: ['Color Theory', 'Perception', 'Systems']
    },
    {
      icon: GitBranch,
      date: '2026.03.19',
      category: 'Process',
      title: 'Version Control for Brand Assets',
      description: 'Git-based workflow for brand management. Tracking every design decision with commit-level precision.',
      tags: ['Workflow', 'Version Control', 'Operations']
    }
  ];

  return (
    <section className="relative py-40 px-8 border-b border-[var(--grid-line)]">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-24"
        >
          <div className="flex items-center gap-4 mb-6 opacity-60">
            <div className="w-8 h-px bg-[var(--star-white)]" />
            <span className="tracking-[0.2em] uppercase" style={{ fontSize: '11px' }}>
              Technical Feed
            </span>
          </div>
          <h2 
            style={{ 
              fontSize: 'clamp(2.5rem, 5vw, 4rem)',
              lineHeight: '1.15',
              letterSpacing: '-0.02em',
              fontWeight: 300,
              maxWidth: '50rem'
            }}
          >
            Building in{' '}
            <span style={{ fontWeight: 400 }}>Public</span>
          </h2>
          <p 
            className="mt-6 opacity-60 max-w-2xl"
            style={{ 
              fontSize: '1.125rem',
              lineHeight: '1.7',
              letterSpacing: '0.01em'
            }}
          >
            We share our methodology, research, and systematic approaches.
            Transparency as a trust mechanism. Quality speaks through documentation.
          </p>
        </motion.div>

        {/* Feed items */}
        <div className="space-y-px bg-[var(--grid-line)]">
          {feedItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="bg-[var(--space-deep)] hover:bg-[var(--space-mid)] transition-colors duration-300 cursor-pointer group"
            >
              <div className="grid md:grid-cols-[auto,1fr] gap-8 p-8">
                {/* Left column - Icon & Date */}
                <div className="flex md:flex-col items-start gap-6 md:gap-8">
                  <item.icon 
                    className="w-8 h-8 opacity-40 group-hover:opacity-70 transition-opacity flex-shrink-0" 
                    strokeWidth={1} 
                  />
                  <div 
                    className="opacity-40 font-mono"
                    style={{ fontSize: '11px', letterSpacing: '0.05em' }}
                  >
                    {item.date}
                  </div>
                </div>

                {/* Right column - Content */}
                <div className="space-y-4">
                  <div 
                    className="uppercase tracking-[0.15em] opacity-40"
                    style={{ fontSize: '10px' }}
                  >
                    {item.category}
                  </div>

                  <h3 
                    style={{ 
                      fontSize: '1.5rem',
                      fontWeight: 400,
                      letterSpacing: '-0.01em'
                    }}
                  >
                    {item.title}
                  </h3>

                  <p 
                    className="opacity-60 max-w-3xl"
                    style={{ 
                      fontSize: '0.9375rem',
                      lineHeight: '1.7',
                      letterSpacing: '0.01em'
                    }}
                  >
                    {item.description}
                  </p>

                  <div className="flex flex-wrap gap-2 pt-2">
                    {item.tags.map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className="px-3 py-1 border border-[var(--grid-line)] opacity-40 group-hover:opacity-60 transition-opacity"
                        style={{ fontSize: '11px', letterSpacing: '0.05em' }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Blueprint showcase */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-24 border border-[var(--grid-line)] bg-[var(--space-deep)] relative overflow-hidden"
          style={{ aspectRatio: '16/9' }}
        >
          {/* Technical blueprint visualization */}
          <div className="absolute inset-0 p-12">
            <div 
              className="uppercase tracking-[0.15em] mb-8 opacity-40"
              style={{ fontSize: '10px' }}
            >
              Sample Output — Brand Architecture Blueprint Extract
            </div>

            {/* Grid system visualization */}
            <div className="relative h-full">
              <div 
                className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage: `
                    linear-gradient(to right, var(--star-white) 1px, transparent 1px),
                    linear-gradient(to bottom, var(--star-white) 1px, transparent 1px)
                  `,
                  backgroundSize: '60px 60px'
                }}
              />

              {/* Overlay annotations */}
              {[
                { x: '10%', y: '20%', label: 'Primary Brand Mark', size: '120×120' },
                { x: '45%', y: '35%', label: 'Typography Scale', size: '1.250 (Major Third)' },
                { x: '70%', y: '55%', label: 'Color System', size: 'OKLCH Space' }
              ].map((annotation, index) => (
                <div
                  key={index}
                  className="absolute"
                  style={{ left: annotation.x, top: annotation.y }}
                >
                  <div className="w-2 h-2 border border-[var(--star-white)] opacity-60" />
                  <div 
                    className="absolute top-4 left-0 whitespace-nowrap opacity-50"
                    style={{ fontSize: '11px', letterSpacing: '0.05em' }}
                  >
                    {annotation.label}
                    <div className="opacity-60 mt-1" style={{ fontSize: '10px' }}>
                      {annotation.size}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
