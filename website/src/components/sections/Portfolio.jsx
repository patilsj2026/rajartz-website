import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const IMAGES = [
  { src: '/images/bmw car wrap.webp', category: 'vehicle', title: 'BMW Car Wrap' },
  { src: '/images/bmw car wrap 2.webp', category: 'vehicle', title: 'Car Wrap Premium' },
  { src: '/images/nexon_after.webp', category: 'vehicle', title: 'Nexon Wrap' },
  { src: '/images/led board roopam.webp', category: 'led', title: 'LED Signboard – Roopam' },
  { src: '/images/anjani niwas led1.webp', category: 'led', title: 'LED Board – Anjani Niwas' },
  { src: '/images/led_board01.webp', category: 'led', title: 'LED Board 1' },
  { src: '/images/led_board02.webp', category: 'led', title: 'LED Board 2' },
  { src: '/images/led_board03.webp', category: 'led', title: 'LED Board 3' },
  { src: '/images/led_board04.webp', category: 'led', title: 'LED Board 4' },
  { src: '/images/3d wood carving.webp', category: 'wood', title: '3D Wood Carving' },
  { src: '/images/House name.webp', category: 'wood', title: 'House Name Board' },
  { src: '/images/wood_carving01.webp', category: 'wood', title: 'Wood Carving 1' },
  { src: '/images/wood_carving02.webp', category: 'wood', title: 'Wood Carving 2' },
  { src: '/images/wood_carving03.webp', category: 'wood', title: 'Wood Carving 3' },
  { src: '/images/wood_carving04.webp', category: 'wood', title: 'Wood Carving 4' },
  { src: '/images/wood_carving05.webp', category: 'wood', title: 'Wood Carving 5' },
  { src: '/images/wood_carving06.webp', category: 'wood', title: 'Wood Carving 6' },
  { src: '/images/wood_carving07.webp', category: 'wood', title: 'Wood Carving 7' },
  { src: '/images/jali cutting.webp', category: 'jali', title: 'Jali Cutting Pattern' },
  { src: '/images/jali cutting 2.webp', category: 'jali', title: 'Jali Cutting Design 2' },
  { src: '/images/jali_cutting_couple.webp', category: 'jali', title: 'Jali Cutting – Couple' },
  { src: '/images/jali_cutting_design01.webp', category: 'jali', title: 'Jali Cutting Design 3' },
  { src: '/images/jali_cutting_design02.webp', category: 'jali', title: 'Jali Cutting Design 4' },
  { src: '/images/jali_cutting_design03.webp', category: 'jali', title: 'Jali Cutting Design 5' },
  { src: '/images/jali_cutting_design04.webp', category: 'jali', title: 'Jali Cutting Design 6' },
  { src: '/images/jali_cutting_design05.webp', category: 'jali', title: 'Jali Cutting Design 7' },
  { src: '/images/jali_cutting_design06.webp', category: 'jali', title: 'Jali Cutting Design 8' },
  { src: '/images/jali_cutting_design07.webp', category: 'jali', title: 'Jali Cutting Design 9' },
  { src: '/images/jali_cutting_design08.webp', category: 'jali', title: 'Jali Cutting Design 10' },
  { src: '/images/jali_cutting_design09.webp', category: 'jali', title: 'Jali Cutting Design 11' },
  { src: '/images/jali_cutting_design10.webp', category: 'jali', title: 'Jali Cutting Design 12' },
  { src: '/images/jali_cutting_temple_decor.webp', category: 'jali', title: 'Jali – Temple Decor' },
  { src: '/images/jali_cutting_temple_decor_02.webp', category: 'jali', title: 'Jali – Temple Decor 2' },
  { src: '/images/hydrodip.webp', category: 'hydro', title: 'Hydro Dipping' },
  { src: '/images/hydrodip2.webp', category: 'hydro', title: 'Hydro Dipping 2' },
  { src: '/images/hydro_dip01.webp', category: 'hydro', title: 'Hydro Dip 1' },
  { src: '/images/hydro_dip02.webp', category: 'hydro', title: 'Hydro Dip 2' },
  { src: '/images/hydro_dip03.webp', category: 'hydro', title: 'Hydro Dip 3' },
  { src: '/images/hydro_dip04.webp', category: 'hydro', title: 'Hydro Dip 4' },
  { src: '/images/hydro_dip05.webp', category: 'hydro', title: 'Hydro Dip 5' },
  { src: '/images/number plate.webp', category: 'vehicle', title: 'Custom Number Plate' },
  { src: '/images/stainless steel plate..tentaive.webp', category: 'jali', title: 'Stainless Steel Plate' },
  { src: '/images/House name.webp', category: 'nameplate', title: 'House Name Plate' },
  { src: '/images/number plate.webp', category: 'nameplate', title: 'Custom Number Plate' },
  { src: '/images/stainless steel plate..tentaive.webp', category: 'nameplate', title: 'Stainless Steel Name Plate' },
  { src: '/images/name_plate01.webp', category: 'nameplate', title: 'Name Plate 1' },
  { src: '/images/name_plate02.webp', category: 'nameplate', title: 'Name Plate 2' },
  { src: '/images/name_plate03.webp', category: 'nameplate', title: 'Name Plate 3' },
  { src: '/images/name_plate04.webp', category: 'nameplate', title: 'Name Plate 4' },
  { src: '/images/name_plate05.webp', category: 'nameplate', title: 'Name Plate 5' },
  { src: '/images/name_plate06.webp', category: 'nameplate', title: 'Name Plate 6' },
  { src: '/images/name_plate07.webp', category: 'nameplate', title: 'Name Plate 7' },
  { src: '/images/name_plate08.webp', category: 'nameplate', title: 'Name Plate 8' },
  { src: '/images/name_plate09.webp', category: 'nameplate', title: 'Name Plate 9' },
  { src: '/images/name_plate10.webp', category: 'nameplate', title: 'Name Plate 10' },
  { src: '/images/name_plate11.webp', category: 'nameplate', title: 'Name Plate 11' },
  { src: '/images/name_plate12.webp', category: 'nameplate', title: 'Name Plate 12' },
  { src: '/images/name_plate13.webp', category: 'nameplate', title: 'Name Plate 13' },
  { src: '/images/name_plate14.webp', category: 'nameplate', title: 'Name Plate 14' },
  { src: '/images/bmw car wrap.webp', category: 'ppf', title: 'PPF – BMW' },
  { src: '/images/bmw car wrap 2.webp', category: 'ppf', title: 'PPF – Paint Protection' },
  { src: '/images/nexon_after.webp', category: 'ppf', title: 'PPF – Nexon' },
  { src: '/images/epoxyResin01.webp', category: 'epoxy', title: 'Epoxy Resin Art 1' },
  { src: '/images/epoxyResin02.webp', category: 'epoxy', title: 'Epoxy Resin Art 2' },
  { src: '/images/epoxyResin03.webp', category: 'epoxy', title: 'Epoxy Resin Art 3' },
  { src: '/images/epoxyResin04.webp', category: 'epoxy', title: 'Epoxy Resin Art 4' },
  { src: '/images/epoxyResin05.webp', category: 'epoxy', title: 'Epoxy Resin Art 5' },
  { src: '/images/VinylFoamBoard01.webp', category: 'vinyl', title: 'Vinyl Foam Board 1' },
  { src: '/images/VinylFoamBoard02.webp', category: 'vinyl', title: 'Vinyl Foam Board 2' },
  { src: '/images/VinylFoamBoard03.webp', category: 'vinyl', title: 'Vinyl Foam Board 3' },
  { src: '/images/VinylFoamBoard04.webp', category: 'vinyl', title: 'Vinyl Foam Board 4' },
  { src: '/images/VinylFoamBoard05.webp', category: 'vinyl', title: 'Vinyl Foam Board 5' },
  { src: '/images/VinylFoamBoard06.webp', category: 'vinyl', title: 'Vinyl Foam Board 6' },
  { src: '/images/VinylFoamBoard07.webp', category: 'vinyl', title: 'Vinyl Foam Board 7' },
  { src: '/images/VinylFoamBoard08.webp', category: 'vinyl', title: 'Vinyl Foam Board 8' },
  { src: '/images/VinylFoamBoard09.webp', category: 'vinyl', title: 'Vinyl Foam Board 9' },
  { src: '/images/VinylFoamBoard10.webp', category: 'vinyl', title: 'Vinyl Foam Board 10' },
  { src: '/images/VinylFoamBoard11.webp', category: 'vinyl', title: 'Vinyl Foam Board 11' },
  { src: '/images/VinylFoamBoard12.webp', category: 'vinyl', title: 'Vinyl Foam Board 12' },
  { src: '/images/CarWash01.webp', category: 'carwash', title: 'Car Wash & Detailing 1' },
  { src: '/images/carWash02.webp', category: 'carwash', title: 'Car Wash & Detailing 2' },
];

const FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'vehicle', label: 'Vehicle Wrap' },
  { key: 'led', label: 'LED Boards' },
  { key: 'wood', label: 'Wood Carving' },
  { key: 'jali', label: 'Jali Cutting' },
  { key: 'hydro', label: 'Hydro Dipping' },
  { key: 'epoxy', label: 'Epoxy Resin' },
  { key: 'vinyl', label: 'Vinyl Foam Board' },
  { key: 'carwash', label: 'Car Wash' },
  { key: 'nameplate', label: 'Name Plates' },
  { key: 'ppf', label: 'PPF' },
];

/* ─── Main component ─────────────────────────────────────────── */
export const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const timerRef = useRef(null);

  const filtered = activeFilter === 'all' ? IMAGES : IMAGES.filter(i => i.category === activeFilter);

  /* Reset to first slide whenever filter changes */
  useEffect(() => {
    setCurrent(0);
  }, [activeFilter]);

  const go = useCallback(
    (dir) => {
      setDirection(dir);
      setCurrent(c => (c + dir + filtered.length) % filtered.length);
    },
    [filtered.length]
  );

  /* Auto-advance — always running */
  useEffect(() => {
    timerRef.current = setInterval(() => go(1), 6000);
    return () => clearInterval(timerRef.current);
  }, [go]);

  /* Preload the next 2 images so they're cached before the slide reaches them */
  useEffect(() => {
    [1, 2].forEach(offset => {
      const nextSrc = filtered[(current + offset) % filtered.length]?.src;
      if (nextSrc) {
        const img = new Image();
        img.src = nextSrc;
      }
    });
  }, [current, filtered]);

  const handleFilter = (key) => {
    setActiveFilter(key);
  };

  const goTo = (idx) => {
    setDirection(idx > current ? 1 : -1);
    setCurrent(idx);
  };

  const slideVariants = {
    enter: (dir) => ({ x: dir > 0 ? '100%' : '-100%', opacity: 0, scale: 0.94 }),
    center: { x: 0, opacity: 1, scale: 1, transition: { duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] } },
    exit: (dir) => ({ x: dir > 0 ? '-100%' : '100%', opacity: 0, scale: 0.94, transition: { duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] } }),
  };

  const item = filtered[current] ?? filtered[0];

  return (
    <section
      id="portfolio"
      className="relative py-24 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #060606 0%, #0d0b07 60%, #060606 100%)' }}
    >
      <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-8">
        {/* ── Heading ── */}
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-3 gold-text">Our Work</h2>
          <p className="text-text-muted text-lg">A showcase of our finest creations</p>
        </motion.div>

        {/* ── Filter pills ── */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {FILTERS.map(f => (
            <motion.button
              key={f.key}
              onClick={() => handleFilter(f.key)}
              whileTap={{ scale: 0.94 }}
              className="px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300"
              style={{
                background: activeFilter === f.key
                  ? 'linear-gradient(135deg, #d4af37, #f4e5b0)'
                  : 'rgba(255,255,255,0.05)',
                color: activeFilter === f.key ? '#0a0a0a' : '#a0a0a0',
                border: `1px solid ${activeFilter === f.key ? '#d4af37' : 'rgba(255,255,255,0.12)'}`,
                boxShadow: activeFilter === f.key ? '0 0 16px rgba(212,175,55,0.4)' : 'none',
              }}
            >
              {f.label}
            </motion.button>
          ))}
        </div>

        {/* ── Stage / Slider ── */}
        <div className="relative">

          {/* Slide window */}
          <div
            className="relative w-full overflow-hidden rounded-2xl aspect-[4/3] md:aspect-video"
            style={{
              background: '#0a0a0a',
              boxShadow: '0 0 60px rgba(212,175,55,0.15), 0 0 120px rgba(0,0,0,0.8)',
              border: '1px solid rgba(212,175,55,0.18)',
            }}
          >
            <AnimatePresence custom={direction} mode="popLayout">
              <motion.div
                key={item.src}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="absolute inset-0"
              >
                {/* Blurred background fill for letterbox areas */}
                <img
                  src={item.src}
                  alt=""
                  aria-hidden
                  className="absolute inset-0 w-full h-full"
                  style={{ objectFit: 'cover', filter: 'blur(22px) brightness(0.35)', transform: 'scale(1.1)' }}
                  draggable={false}
                />
                {/* Main image — full visibility, no cropping */}
                <img
                  src={item.src}
                  alt={item.title}
                  className="absolute inset-0 w-full h-full"
                  style={{ objectFit: 'contain' }}
                  draggable={false}
                  decoding="async"
                  fetchPriority="high"
                />
                {/* Gradient overlay */}
                <div
                  className="absolute inset-0"
                  style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.1) 50%, transparent 100%)' }}
                />
                {/* Title badge */}
                <motion.div
                  className="absolute bottom-6 left-6"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.4 }}
                >
                  <span
                    className="inline-block text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-2"
                    style={{
                      background: 'rgba(212,175,55,0.2)',
                      border: '1px solid rgba(212,175,55,0.5)',
                      color: '#d4af37',
                    }}
                  >
                    {item.category}
                  </span>
                  <p className="text-white text-xl md:text-2xl font-bold drop-shadow-lg">{item.title}</p>
                </motion.div>

                {/* Slide counter */}
                <div className="absolute top-4 right-5 text-xs font-semibold" style={{ color: 'rgba(212,175,55,0.7)' }}>
                  {current + 1} / {filtered.length}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Progress bar */}
            <motion.div
              key={`${item.src}-bar`}
              className="absolute bottom-0 left-0 h-[3px] z-20 rounded-b-2xl"
              style={{ background: 'linear-gradient(90deg, #d4af37, #f4e5b0)' }}
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: 3.0, ease: 'linear' }}
            />

            {/* Left arrow — overlaid */}
            <motion.button
              whileHover={{ scale: 1.12 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => go(-1)}
              aria-label="Previous"
              className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center text-2xl font-bold z-30 transition-all duration-200"
              style={{
                background: 'rgba(0,0,0,0.55)',
                border: '1px solid rgba(212,175,55,0.45)',
                color: '#d4af37',
                backdropFilter: 'blur(8px)',
                boxShadow: '0 0 18px rgba(212,175,55,0.2)',
              }}
            >
              ‹
            </motion.button>

            {/* Right arrow — overlaid */}
            <motion.button
              whileHover={{ scale: 1.12 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => go(1)}
              aria-label="Next"
              className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center text-2xl font-bold z-30 transition-all duration-200"
              style={{
                background: 'rgba(0,0,0,0.55)',
                border: '1px solid rgba(212,175,55,0.45)',
                color: '#d4af37',
                backdropFilter: 'blur(8px)',
                boxShadow: '0 0 18px rgba(212,175,55,0.2)',
              }}
            >
              ›
            </motion.button>
          </div>
        </div>

        {/* ── Thumbnail strip ── */}
        <div className="mt-6 flex gap-3 justify-center overflow-x-auto pb-2 px-2" style={{ scrollbarWidth: 'none' }}>
          {filtered.map((img, idx) => (
            <motion.button
              key={img.src}
              onClick={() => goTo(idx)}
              whileHover={{ scale: 1.07 }}
              whileTap={{ scale: 0.95 }}
              className="flex-shrink-0 rounded-lg overflow-hidden transition-all duration-300"
              style={{
                width: '72px',
                height: '48px',
                background: '#0a0a0a',
                border: idx === current
                  ? '2px solid #d4af37'
                  : '2px solid rgba(255,255,255,0.08)',
                boxShadow: idx === current ? '0 0 14px rgba(212,175,55,0.5)' : 'none',
                opacity: idx === current ? 1 : 0.45,
              }}
              aria-label={img.title}
            >
              <img src={img.src} alt={img.title} className="w-full h-full" style={{ objectFit: 'contain' }} draggable={false} loading="lazy" decoding="async" />
            </motion.button>
          ))}
        </div>

        {/* ── Dot indicators ── */}
        <div className="flex justify-center gap-2 mt-5">
          {filtered.map((_, idx) => (
            <button
              key={idx}
              onClick={() => goTo(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className="rounded-full transition-all duration-300"
              style={{
                width: idx === current ? '24px' : '8px',
                height: '8px',
                background: idx === current
                  ? 'linear-gradient(90deg, #d4af37, #f4e5b0)'
                  : 'rgba(255,255,255,0.2)',
                boxShadow: idx === current ? '0 0 8px rgba(212,175,55,0.6)' : 'none',
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
