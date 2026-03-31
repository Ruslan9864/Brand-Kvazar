import { motion } from 'motion/react';
import { TrendingDown, Zap, Target } from 'lucide-react';

export function GapSection() {
  const problems = [
    {
      icon: TrendingDown,
      metric: '73%',
      title: 'Provincial Meaning Collapse',
      description: 'Local brands lose to global standards. No structural defense against market entropy.'
    },
    {
      icon: Zap,
      metric: '2.1x',
      title: 'Visual Noise Multiplier',
      description: 'Exponential growth of meaningless design. Signal drowns in decorative pollution.'
    },
    {
      icon: Target,
      metric: '0.3%',
      title: 'Strategic Coherence',
      description: 'Most agencies operate at tactical level. No systematic architecture for growth.'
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
              Problem Space Analysis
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
            Market Chaos &{' '}
            <span style={{ fontWeight: 400 }}>Visual Noise</span>
          </h2>
        </motion.div>

        {/* Problem grid */}
        <div className="grid md:grid-cols-3 gap-px bg-[var(--grid-line)]">
          {problems.map((problem, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-[var(--space-deep)] p-12 hover:bg-[var(--space-mid)] transition-colors duration-300"
            >
              <problem.icon className="w-8 h-8 mb-8 opacity-60" strokeWidth={1} />
              
              <div 
                className="mb-4"
                style={{ fontSize: '3rem', fontWeight: 300, lineHeight: '1' }}
              >
                {problem.metric}
              </div>

              <h3 
                className="mb-4"
                style={{ 
                  fontSize: '1.25rem',
                  fontWeight: 400,
                  letterSpacing: '-0.01em'
                }}
              >
                {problem.title}
              </h3>

              <p 
                className="opacity-60"
                style={{ 
                  fontSize: '0.9375rem',
                  lineHeight: '1.7',
                  letterSpacing: '0.01em'
                }}
              >
                {problem.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Data visualization */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-24 p-12 border border-[var(--grid-line)] bg-[var(--space-deep)]"
        >
          <div className="flex items-center justify-between mb-8">
            <span className="uppercase tracking-[0.15em]" style={{ fontSize: '11px', opacity: 0.6 }}>
              Market Signal Degradation — 2020–2026
            </span>
            <span className="uppercase tracking-[0.15em]" style={{ fontSize: '11px', opacity: 0.6 }}>
              Entropy Index
            </span>
          </div>

          <div className="relative h-px bg-[var(--grid-line)] overflow-visible">
            {[0, 1, 2, 3, 4, 5, 6].map((year) => (
              <div
                key={year}
                className="absolute top-0"
                style={{ left: `${(year / 6) * 100}%` }}
              >
                <div 
                  className="w-px bg-[var(--star-white)]"
                  style={{ 
                    height: `${Math.pow(1.3, year) * 20}px`,
                    transform: 'translateY(-100%)',
                    opacity: 0.6
                  }}
                />
                <div 
                  className="absolute top-4 left-0 transform -translate-x-1/2 opacity-40"
                  style={{ fontSize: '10px' }}
                >
                  {2020 + year}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
