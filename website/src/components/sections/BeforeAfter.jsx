import React from 'react';
import { motion } from 'framer-motion';

const PAIRS = [
  {
    before: '/images/before_image_comet.webp',
    after: '/images/after_image_comet.webp',
    title: 'Car Wrap',
    category: 'Vehicle Wrap',
  },
  {
    before: '/images/nexon_before.webp',
    after: '/images/nexon_after.webp',
    title: 'Nexon Wrap',
    category: 'Vehicle Wrap',
  },
  {
    combined: '/images/bmwBeforeAfterCombined.webp',
    title: 'BMW Transformation',
    category: 'Vehicle Wrap',
  },
  {
    combined: '/images/audiBeforeAfterCombinedjpeg.webp',
    title: 'Audi Transformation',
    category: 'Vehicle Wrap',
  },
];

const PairCard = ({ pair, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.15 }}
    className="rounded-2xl overflow-hidden"
    style={{
      border: '1px solid rgba(212,175,55,0.18)',
      background: 'rgba(255,255,255,0.02)',
    }}
  >
    {pair.combined ? (
      /* Combined before+after single image */
      <div>
        <div
          style={{ background: '#0a0a0a' }}
        >
          <img
            src={pair.combined}
            alt={pair.title}
            className="w-full h-auto object-contain md:object-cover md:h-80"
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="py-2 flex justify-center" style={{ borderTop: '1px solid rgba(212,175,55,0.12)' }}>
          <span
            className="text-xs font-bold uppercase tracking-widest px-4 py-1 rounded-full"
            style={{
              background: 'rgba(212,175,55,0.2)',
              border: '1px solid rgba(212,175,55,0.55)',
              color: '#d4af37',
              whiteSpace: 'nowrap',
            }}
          >
            Before &amp; After
          </span>
        </div>
      </div>
    ) : (
      /* Split before / after layout */
      <div className="grid grid-cols-2 relative">
      {/* Before */}
      <div className="relative">
        <img
          src={pair.before}
          alt={`${pair.title} before`}
          className="w-full object-cover"
          style={{ height: '260px' }}
          loading="lazy"
          decoding="async"
        />
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.55) 0%, transparent 50%)' }}
        />
        <span
          className="absolute bottom-3 left-1/2 -translate-x-1/2 text-xs font-bold uppercase tracking-widest px-4 py-1 rounded-full"
          style={{
            background: 'rgba(0,0,0,0.55)',
            border: '1px solid rgba(255,255,255,0.25)',
            color: '#e0e0e0',
          }}
        >
          Before
        </span>
      </div>

      {/* Divider */}
      <div
        className="absolute top-0 bottom-0"
        style={{
          left: '50%',
          width: '2px',
          background: 'linear-gradient(to bottom, transparent, #d4af37, transparent)',
          zIndex: 2,
        }}
      />

      {/* After */}
      <div className="relative">
        <img
          src={pair.after}
          alt={`${pair.title} after`}
          className="w-full object-cover"
          style={{ height: '260px' }}
          loading="lazy"
          decoding="async"
        />
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.55) 0%, transparent 50%)' }}
        />
        <span
          className="absolute bottom-3 left-1/2 -translate-x-1/2 text-xs font-bold uppercase tracking-widest px-4 py-1 rounded-full"
          style={{
            background: 'rgba(212,175,55,0.2)',
            border: '1px solid rgba(212,175,55,0.55)',
            color: '#d4af37',
          }}
        >
          After
        </span>
      </div>
    </div>
    )}

    {/* Footer */}
    <div className="py-4 text-center" style={{ borderTop: '1px solid rgba(212,175,55,0.12)' }}>
      <p className="font-semibold text-white">{pair.title}</p>
      <span className="text-sm" style={{ color: '#d4af37' }}>{pair.category}</span>
    </div>
  </motion.div>
);

export const BeforeAfter = () => {
  return (
    <section id="before-after" className="py-24 px-6 lg:px-8 max-w-7xl mx-auto">
      <motion.div
        className="text-center mb-16"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-4 gold-text">Transformations</h2>
        <p className="text-text-muted text-lg">See the difference our work makes</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {PAIRS.map((pair, i) => (
          <PairCard key={i} pair={pair} index={i} />
        ))}
      </div>
    </section>
  );
};
