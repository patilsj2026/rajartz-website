import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export const ServiceModal = ({ service, onClose }) => {
  const images = service.images?.length ? service.images : [service.image];
  const [activeIndex, setActiveIndex] = useState(0);

  /* Preload the adjacent images so navigation feels instant */
  useEffect(() => {
    [-1, 1].forEach(offset => {
      const src = images[(activeIndex + offset + images.length) % images.length];
      if (src) {
        const img = new Image();
        img.src = src;
      }
    });
  }, [activeIndex, images]);

  const handleWhatsAppQuote = () => {
    const message = `Hello Raj Artz! I am interested in your ${service.title} service. Can you share more details?`;
    const url = `https://wa.me/918928777727?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  const prev = useCallback(
    () => setActiveIndex((i) => (i - 1 + images.length) % images.length),
    [images.length]
  );
  const next = useCallback(
    () => setActiveIndex((i) => (i + 1) % images.length),
    [images.length]
  );

  // Keyboard navigation
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [prev, next, onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ backgroundColor: 'rgba(10,10,10,0.95)', backdropFilter: 'blur(12px)' }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="w-full max-w-5xl rounded-2xl overflow-hidden relative flex flex-col md:flex-row"
        style={{
          background: 'rgba(18,18,18,0.98)',
          border: '1px solid rgba(212,175,55,0.3)',
          maxHeight: '90vh',
        }}
        initial={{ scale: 0.85, y: 60, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.85, y: 60, opacity: 0 }}
        transition={{ type: 'spring', damping: 26, stiffness: 260 }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 z-20 p-2 rounded-full transition-all hover:opacity-80"
          style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(212,175,55,0.3)' }}
          aria-label="Close modal"
        >
          <X className="w-4 h-4 text-white" />
        </button>

        {/* Left: Service Info */}
        <div
          className="md:w-56 flex-shrink-0 flex flex-col justify-between p-6"
          style={{ borderRight: '1px solid rgba(212,175,55,0.15)' }}
        >
          <div>
            <div
              className="p-2 rounded-lg inline-flex items-center justify-center mb-4"
              style={{ backgroundColor: `${service.color}25` }}
            >
              <service.icon size={30} style={{ color: service.color }} strokeWidth={2} />
            </div>
            <h3
              className="text-xl font-bold mb-2 leading-tight"
              style={{
                background: 'linear-gradient(135deg, #D4AF37, #F5D76E)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              {service.title}
            </h3>
            <p className="text-neutral-400 text-sm leading-relaxed">{service.description}</p>
          </div>
          <button
            onClick={handleWhatsAppQuote}
            className="mt-6 w-full px-4 py-2.5 rounded-lg text-sm font-semibold text-black transition-all hover:opacity-90 active:scale-95"
            style={{ background: 'linear-gradient(135deg, #D4AF37, #F5D76E)' }}
          >
            Get a Quote
          </button>
        </div>

        {/* Right: Image Gallery */}
        <div className="flex-1 flex flex-col min-h-0 min-w-0">
          {/* Main Image */}
          <div className="relative flex-1 bg-black flex items-center justify-center overflow-hidden" style={{ minHeight: 0 }}>
            <AnimatePresence mode="wait">
              <motion.img
                key={activeIndex}
                src={images[activeIndex]}
                alt={`${service.title} — photo ${activeIndex + 1}`}
                className="w-full h-full object-contain"
                style={{ maxHeight: '65vh' }}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.22 }}
                draggable={false}
              />
            </AnimatePresence>

            {/* Image counter */}
            <div
              className="absolute bottom-3 right-3 px-3 py-1 rounded-full text-xs font-medium text-white"
              style={{ background: 'rgba(0,0,0,0.65)' }}
            >
              {activeIndex + 1} / {images.length}
            </div>

            {/* Prev / Next arrows */}
            {images.length > 1 && (
              <>
                <button
                  onClick={prev}
                  className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full transition-all hover:opacity-90 active:scale-95"
                  style={{ background: 'rgba(0,0,0,0.6)', border: '1px solid rgba(212,175,55,0.35)' }}
                  aria-label="Previous image"
                >
                  <ChevronLeft className="w-5 h-5 text-white" />
                </button>
                <button
                  onClick={next}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full transition-all hover:opacity-90 active:scale-95"
                  style={{ background: 'rgba(0,0,0,0.6)', border: '1px solid rgba(212,175,55,0.35)' }}
                  aria-label="Next image"
                >
                  <ChevronRight className="w-5 h-5 text-white" />
                </button>
              </>
            )}
          </div>

          {/* Thumbnail Strip */}
          {images.length > 1 && (
            <div
              className="flex gap-2 p-3 overflow-x-auto"
              style={{ borderTop: '1px solid rgba(212,175,55,0.15)', background: 'rgba(0,0,0,0.4)', flexShrink: 0 }}
            >
              {images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveIndex(i)}
                  className="flex-shrink-0 rounded-md overflow-hidden transition-all duration-200 focus:outline-none"
                  style={{
                    width: 60,
                    height: 44,
                    border: i === activeIndex ? `2px solid #D4AF37` : '2px solid rgba(255,255,255,0.1)',
                    opacity: i === activeIndex ? 1 : 0.5,
                    transform: i === activeIndex ? 'scale(1.06)' : 'scale(1)',
                  }}
                  aria-label={`View image ${i + 1}`}
                >
                  <img src={img} alt={`thumb ${i + 1}`} className="w-full h-full object-cover" draggable={false} loading="lazy" decoding="async" />
                </button>
              ))}
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};
