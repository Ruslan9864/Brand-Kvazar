import { motion } from 'motion/react';
import { Search, Compass, Grid3x3, Building2 } from 'lucide-react';

export function MethodSection() {
  const methods = [
    {
      icon: Search,
      number: '01',
      title: 'Research',
      subtitle: 'OSINT & Market Intelligence',
      description: 'Deep reconnaissance of competitive landscapes. We map hidden structures and power dynamics using intelligence methodologies.',
      capabilities: [
        'Competitive signal analysis',
        'Market entropy mapping',
        'Strategic gap identification',
        'Brand positioning matrices'
      ]
    },
    {
      icon: Compass,
      number: '02',
      title: 'Strategy',
      subtitle: 'Coordinate System Design',
      description: 'We don\'t create marketing plans. We architect coordinate systems that define your market position with mathematical precision.',
      capabilities: [
        'Strategic axis definition',
        'Growth orbit modeling',
        'Semantic territory claims',
        'Competitive moat engineering'
      ]
    },
    {
      icon: Grid3x3,
      number: '03',
      title: 'System',
      subtitle: 'Modular Architecture',
      description: 'Brand as a system, not a logo. Every element follows structural logic. Every decision has computational justification.',
      capabilities: [
        'Visual language systems',
        'Typographic hierarchies',
        'Color theory frameworks',
        'Grid & proportion systems'
      ]
    },
    {
      icon: Building2,
      number: '04',
      title: 'Architecture',
      subtitle: 'Implementation Framework',
      description: 'We build the infrastructure for brand operations. Not templates—engineering specifications for systematic execution.',
      capabilities: [
        'Brand management systems',
        'Asset generation frameworks',
        'Quality control protocols',
        'Evolution roadmaps'
      ]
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
              Methodology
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
            The{' '}
            <span style={{ fontWeight: 400 }}>Astrolabe Method</span>
          </h2>
          <p 
            className="mt-6 opacity-60 max-w-2xl"
            style={{ 
              fontSize: '1.125rem',
              lineHeight: '1.7',
              letterSpacing: '0.01em'
            }}
          >
            Ancient astronomers used astrolabes to map celestial mechanics.
            We use the same principle to map market dynamics and build navigational systems for brands.
          </p>
        </motion.div>

        {/* Method steps */}
        <div className="space-y-px bg-[var(--grid-line)]">
          {methods.map((method, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-[var(--space-deep)] hover:bg-[var(--space-mid)] transition-colors duration-300"
            >
              <div className="grid md:grid-cols-[1fr,2fr] gap-12 p-12">
                {/* Left column */}
                <div className="space-y-8">
                  <method.icon className="w-10 h-10 opacity-60" strokeWidth={1} />
                  
                  <div>
                    <div 
                      className="mb-2 opacity-40"
                      style={{ fontSize: '11px', letterSpacing: '0.2em' }}
                    >
                      {method.number}
                    </div>
                    <h3 
                      style={{ 
                        fontSize: '2rem',
                        fontWeight: 300,
                        letterSpacing: '-0.01em',
                        marginBottom: '0.5rem'
                      }}
                    >
                      {method.title}
                    </h3>
                    <div 
                      className="opacity-60"
                      style={{ fontSize: '0.9375rem', letterSpacing: '0.01em' }}
                    >
                      {method.subtitle}
                    </div>
                  </div>
                </div>

                {/* Right column */}
                <div className="space-y-8">
                  <p 
                    className="opacity-70"
                    style={{ 
                      fontSize: '1.0625rem',
                      lineHeight: '1.7',
                      letterSpacing: '0.01em'
                    }}
                  >
                    {method.description}
                  </p>

                  <div className="grid grid-cols-2 gap-4">
                    {method.capabilities.map((capability, capIndex) => (
                      <div 
                        key={capIndex}
                        className="flex items-start gap-3"
                      >
                        <div className="w-1 h-1 bg-[var(--star-white)] opacity-60 mt-2" />
                        <span 
                          className="opacity-60"
                          style={{ fontSize: '0.875rem', lineHeight: '1.6' }}
                        >
                          {capability}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Technical diagram */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-24 p-16 border border-[var(--grid-line)] bg-[var(--space-deep)] relative overflow-hidden"
        >
          <div className="relative z-10">
            <div 
              className="uppercase tracking-[0.15em] mb-12 opacity-60"
              style={{ fontSize: '11px' }}
            >
              Process Architecture — Sequential Dependencies
            </div>

            <div className="flex items-center justify-between">
              {['Research', 'Strategy', 'System', 'Architecture'].map((step, index) => (
                <div key={index} className="flex items-center">
                  <div className="text-center">
                    <div 
                      className="w-16 h-16 border border-[var(--star-white)] flex items-center justify-center mb-4"
                      style={{ opacity: 1 - index * 0.15 }}
                    >
                      <span style={{ fontSize: '1.5rem', fontWeight: 300 }}>
                        {index + 1}
                      </span>
                    </div>
                    <div 
                      className="opacity-60"
                      style={{ fontSize: '0.875rem', letterSpacing: '0.05em' }}
                    >
                      {step}
                    </div>
                  </div>
                  {index < 3 && (
                    <div 
                      className="w-24 h-px bg-[var(--star-white)] mx-8 opacity-30"
                    />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Background grid */}
          <div 
            className="absolute inset-0 opacity-5"
            style={{
              backgroundImage: `
                linear-gradient(to right, var(--star-white) 1px, transparent 1px),
                linear-gradient(to bottom, var(--star-white) 1px, transparent 1px)
              `,
              backgroundSize: '40px 40px'
            }}
          />
        </motion.div>
      </div>
    </section>
  );
}
