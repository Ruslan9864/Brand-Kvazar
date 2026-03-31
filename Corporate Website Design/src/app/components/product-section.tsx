import { motion } from 'motion/react';
import { FileText, Network } from 'lucide-react';

export function ProductSection() {
  const products = [
    {
      icon: Network,
      title: 'Brand Architecture Blueprint',
      subtitle: 'Strategic Foundation System',
      description: 'Complete architectural documentation for your brand. Not a style guide—an operational manual with mathematical precision.',
      deliverables: [
        'Strategic positioning maps',
        'Visual system specifications',
        'Typographic hierarchies',
        'Color computation frameworks',
        'Grid & proportion systems',
        'Implementation protocols'
      ],
      metrics: {
        timeline: '8–12 weeks',
        format: 'Technical specifications',
        updates: 'Quarterly evolution'
      }
    },
    {
      icon: FileText,
      title: 'Strategic Audit',
      subtitle: 'Competitive Intelligence Report',
      description: 'Deep reconnaissance of your market position. OSINT-grade analysis revealing hidden structures and strategic opportunities.',
      deliverables: [
        'Market entropy analysis',
        'Competitive mapping',
        'Signal-to-noise ratios',
        'Strategic gap identification',
        'Positioning recommendations',
        'Growth orbit projections'
      ],
      metrics: {
        timeline: '3–4 weeks',
        format: 'Classified documentation',
        updates: 'On-demand refresh'
      }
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
              Product Ecosystem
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
            Management Tools, Not{' '}
            <span style={{ fontWeight: 400 }}>Design Packages</span>
          </h2>
        </motion.div>

        {/* Product cards */}
        <div className="grid lg:grid-cols-2 gap-px bg-[var(--grid-line)]">
          {products.map((product, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-[var(--space-deep)] p-12 hover:bg-[var(--space-mid)] transition-colors duration-300 group"
            >
              <product.icon 
                className="w-12 h-12 mb-12 opacity-60 group-hover:opacity-100 transition-opacity" 
                strokeWidth={1} 
              />

              <div className="space-y-8">
                <div>
                  <h3 
                    className="mb-2"
                    style={{ 
                      fontSize: '1.75rem',
                      fontWeight: 400,
                      letterSpacing: '-0.01em'
                    }}
                  >
                    {product.title}
                  </h3>
                  <div 
                    className="opacity-60 mb-6"
                    style={{ fontSize: '0.9375rem', letterSpacing: '0.01em' }}
                  >
                    {product.subtitle}
                  </div>
                  <p 
                    className="opacity-70"
                    style={{ 
                      fontSize: '1.0625rem',
                      lineHeight: '1.7',
                      letterSpacing: '0.01em'
                    }}
                  >
                    {product.description}
                  </p>
                </div>

                {/* Deliverables */}
                <div className="border-t border-[var(--grid-line)] pt-8">
                  <div 
                    className="uppercase tracking-[0.15em] mb-6 opacity-40"
                    style={{ fontSize: '10px' }}
                  >
                    Core Deliverables
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    {product.deliverables.map((item, itemIndex) => (
                      <div 
                        key={itemIndex}
                        className="flex items-start gap-3"
                      >
                        <div className="w-1 h-1 bg-[var(--star-white)] opacity-40 mt-2 flex-shrink-0" />
                        <span 
                          className="opacity-60"
                          style={{ fontSize: '0.875rem', lineHeight: '1.5' }}
                        >
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Metrics */}
                <div className="grid grid-cols-3 gap-6 border-t border-[var(--grid-line)] pt-8">
                  <div>
                    <div 
                      className="uppercase tracking-[0.15em] mb-2 opacity-40"
                      style={{ fontSize: '10px' }}
                    >
                      Timeline
                    </div>
                    <div 
                      className="opacity-70"
                      style={{ fontSize: '0.9375rem' }}
                    >
                      {product.metrics.timeline}
                    </div>
                  </div>
                  <div>
                    <div 
                      className="uppercase tracking-[0.15em] mb-2 opacity-40"
                      style={{ fontSize: '10px' }}
                    >
                      Format
                    </div>
                    <div 
                      className="opacity-70"
                      style={{ fontSize: '0.9375rem' }}
                    >
                      {product.metrics.format}
                    </div>
                  </div>
                  <div>
                    <div 
                      className="uppercase tracking-[0.15em] mb-2 opacity-40"
                      style={{ fontSize: '10px' }}
                    >
                      Updates
                    </div>
                    <div 
                      className="opacity-70"
                      style={{ fontSize: '0.9375rem' }}
                    >
                      {product.metrics.updates}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Pricing philosophy */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-24 p-12 border border-[var(--grid-line)] bg-[var(--space-deep)]"
        >
          <div className="max-w-3xl">
            <div 
              className="uppercase tracking-[0.15em] mb-6 opacity-40"
              style={{ fontSize: '11px' }}
            >
              Investment Framework
            </div>
            <p 
              className="opacity-70 mb-6"
              style={{ 
                fontSize: '1.125rem',
                lineHeight: '1.7',
                letterSpacing: '0.01em'
              }}
            >
              We don't publish pricing. Each engagement is architected based on complexity, timeline, and strategic scope. 
              Typical investments range from $45,000 to $180,000 for complete systems.
            </p>
            <p 
              className="opacity-50"
              style={{ 
                fontSize: '0.9375rem',
                lineHeight: '1.7',
                letterSpacing: '0.01em'
              }}
            >
              We work with organizations that understand the difference between cost and investment. 
              If you require comparative quotes, we're not the right partner.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
