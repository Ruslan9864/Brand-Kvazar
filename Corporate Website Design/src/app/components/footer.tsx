import { motion } from 'motion/react';
import { MapPin, Mail, ExternalLink } from 'lucide-react';

export function Footer() {
  return (
    <footer className="relative py-24 px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 mb-16">
          {/* Left column - Brand & Philosophy */}
          <div className="space-y-8">
            <div>
              <h3 
                className="mb-4"
                style={{ 
                  fontSize: '2.5rem',
                  fontWeight: 300,
                  letterSpacing: '-0.02em'
                }}
              >
                ASTRA
              </h3>
              <div 
                className="opacity-60"
                style={{ fontSize: '0.875rem', letterSpacing: '0.15em' }}
              >
                KVAZAR STRATEGIC ARCHITECTURE
              </div>
            </div>

            <p 
              className="opacity-60 max-w-md"
              style={{ 
                fontSize: '1.0625rem',
                lineHeight: '1.7',
                letterSpacing: '0.01em'
              }}
            >
              We operate from Samarkand—not as exoticism, but as strategic positioning.
              Distance provides clarity. The air is clearer here.
            </p>

            <div className="pt-8 border-t border-[var(--grid-line)]">
              <div 
                className="uppercase tracking-[0.15em] mb-4 opacity-40"
                style={{ fontSize: '10px' }}
              >
                Philosophy
              </div>
              <p 
                className="opacity-50 max-w-lg italic"
                style={{ 
                  fontSize: '0.9375rem',
                  lineHeight: '1.7',
                  letterSpacing: '0.01em'
                }}
              >
                "Every line must have a mathematical reason for existing. 
                Every color, a perceptual justification. Every decision, a strategic rationale."
              </p>
            </div>
          </div>

          {/* Right column - Contact & Location */}
          <div className="space-y-12">
            <div>
              <div 
                className="uppercase tracking-[0.15em] mb-6 opacity-40"
                style={{ fontSize: '10px' }}
              >
                Location
              </div>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <MapPin className="w-5 h-5 opacity-40 flex-shrink-0 mt-1" strokeWidth={1.5} />
                  <div>
                    <div 
                      style={{ fontSize: '1.0625rem', letterSpacing: '0.01em' }}
                    >
                      Samarkand, Uzbekistan
                    </div>
                    <div 
                      className="opacity-40 mt-1 font-mono"
                      style={{ fontSize: '11px', letterSpacing: '0.05em' }}
                    >
                      39.6270° N, 66.9750° E
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <div 
                className="uppercase tracking-[0.15em] mb-6 opacity-40"
                style={{ fontSize: '10px' }}
              >
                Contact
              </div>
              <div className="space-y-4">
                <motion.a
                  href="mailto:observatory@astra.uz"
                  className="flex items-center gap-4 opacity-60 hover:opacity-100 transition-opacity group"
                  whileHover={{ x: 4 }}
                  transition={{ duration: 0.2 }}
                >
                  <Mail className="w-5 h-5 flex-shrink-0" strokeWidth={1.5} />
                  <span style={{ fontSize: '1.0625rem', letterSpacing: '0.01em' }}>
                    observatory@astra.uz
                  </span>
                </motion.a>

                <motion.a
                  href="#"
                  className="flex items-center gap-4 opacity-60 hover:opacity-100 transition-opacity group"
                  whileHover={{ x: 4 }}
                  transition={{ duration: 0.2 }}
                >
                  <ExternalLink className="w-5 h-5 flex-shrink-0" strokeWidth={1.5} />
                  <span style={{ fontSize: '1.0625rem', letterSpacing: '0.01em' }}>
                    Technical Documentation
                  </span>
                </motion.a>
              </div>
            </div>

            <div className="pt-8 border-t border-[var(--grid-line)]">
              <div 
                className="uppercase tracking-[0.15em] mb-4 opacity-40"
                style={{ fontSize: '10px' }}
              >
                Engagement Criteria
              </div>
              <p 
                className="opacity-50"
                style={{ 
                  fontSize: '0.875rem',
                  lineHeight: '1.7',
                  letterSpacing: '0.01em'
                }}
              >
                We work with organizations that value systematic thinking over aesthetic trends.
                Minimum engagement: $45,000. Response time: 48–72 hours.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-[var(--grid-line)] flex flex-col md:flex-row justify-between items-center gap-6">
          <div 
            className="opacity-40"
            style={{ fontSize: '11px', letterSpacing: '0.05em' }}
          >
            © 2026 ASTRA. Strategic Brand Architecture. All systems proprietary.
          </div>

          <div className="flex items-center gap-8">
            <a 
              href="#" 
              className="opacity-40 hover:opacity-70 transition-opacity"
              style={{ fontSize: '11px', letterSpacing: '0.05em' }}
            >
              Privacy Framework
            </a>
            <a 
              href="#" 
              className="opacity-40 hover:opacity-70 transition-opacity"
              style={{ fontSize: '11px', letterSpacing: '0.05em' }}
            >
              Terms of Engagement
            </a>
          </div>
        </div>

        {/* Final tagline */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
          className="text-center mt-16 pt-16 border-t border-[var(--grid-line)]"
        >
          <p 
            className="opacity-30"
            style={{ 
              fontSize: '0.875rem',
              letterSpacing: '0.2em',
              textTransform: 'uppercase'
            }}
          >
            Where Structure Meets Strategy
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
