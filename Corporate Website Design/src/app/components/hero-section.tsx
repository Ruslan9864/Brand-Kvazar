import { motion } from 'motion/react';
import { ConstellationCanvas } from './constellation-canvas';

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden border-b border-[var(--grid-line)]">
      <ConstellationCanvas />
      
      <div className="relative z-10 max-w-7xl mx-auto px-8 py-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-12"
        >
          {/* Coordinate marker */}
          <div className="flex items-center gap-4 opacity-60">
            <div className="w-2 h-2 border border-[var(--star-white)]" />
            <span className="tracking-[0.2em] uppercase" style={{ fontSize: '11px', letterSpacing: '0.2em' }}>
              39.6270° N, 66.9750° E — Samarkand Observatory
            </span>
          </div>

          {/* Main headline */}
          <h1 
            className="max-w-5xl"
            style={{ 
              fontSize: 'clamp(3rem, 8vw, 6.5rem)',
              lineHeight: '1.1',
              letterSpacing: '-0.02em',
              fontWeight: 300
            }}
          >
            Designing Brand Systems
            <br />
            with a{' '}
            <span 
              className="relative inline-block"
              style={{ fontWeight: 400 }}
            >
              Growth Orbit
              <motion.span
                className="absolute -bottom-2 left-0 h-px bg-[var(--star-white)]"
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ duration: 1.2, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
              />
            </span>
          </h1>

          {/* Subtitle */}
          <p 
            className="max-w-2xl opacity-70"
            style={{ 
              fontSize: '1.125rem',
              lineHeight: '1.8',
              letterSpacing: '0.01em'
            }}
          >
            Strategic architecture for brands that require systematic precision.
            We build not campaigns, but coordinate systems for sustained market dominance.
          </p>

          {/* Metrics grid */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="grid grid-cols-3 gap-12 max-w-3xl pt-12 border-t border-[var(--grid-line)]"
          >
            <MetricItem number="0.001%" label="Agencies at this level" />
            <MetricItem number="94%" label="Client retention rate" />
            <MetricItem number="3.2x" label="Avg. market growth" />
          </motion.div>
        </motion.div>
      </div>

      {/* Grid overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(to right, var(--grid-line) 1px, transparent 1px),
            linear-gradient(to bottom, var(--grid-line) 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px'
        }} />
      </div>
    </section>
  );
}

function MetricItem({ number, label }: { number: string; label: string }) {
  return (
    <div className="space-y-2">
      <div style={{ fontSize: '2.5rem', fontWeight: 300, lineHeight: '1' }}>
        {number}
      </div>
      <div 
        className="opacity-60 uppercase"
        style={{ fontSize: '11px', letterSpacing: '0.15em' }}
      >
        {label}
      </div>
    </div>
  );
}
