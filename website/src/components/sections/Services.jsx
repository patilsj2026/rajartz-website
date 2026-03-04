import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Car, Lightbulb, Hammer, Grid3x3, Droplets, Home, Hash, Layers, Waves, Sparkles, Tag, Shield } from 'lucide-react';
import { ServiceModal } from '../ui/ServiceModal';

const services = [
  {
    id: 'vehicle-wrap',
    title: 'Vehicle Wrapping',
    icon: Car,
    description: 'Transform your vehicle with premium wraps — matte, gloss, chrome finishes.',
    color: '#d4af37',
    image: '/images/bmw car wrap.webp',
    images: [
      '/images/bmw car wrap.webp',
      '/images/bmw car wrap 2.webp',
      '/images/bmwBeforeAfterCombined.webp',
      '/images/audiBeforeAfterCombinedjpeg.webp',
    ],
  },
  {
    id: 'led-boards',
    title: 'LED Signboards',
    icon: Lightbulb,
    description: 'Eye-catching illuminated signs with custom designs and neon effects.',
    color: '#00ffff',
    image: '/images/led board roopam.webp',
    images: [
      '/images/led board roopam.webp',
      '/images/anjani niwas led1.webp',
      '/images/led_board01.webp',
      '/images/led_board02.webp',
      '/images/led_board03.webp',
      '/images/led_board04.webp',
    ],
  },
  {
    id: 'wood-carving',
    title: 'Wood Carving',
    icon: Hammer,
    description: 'Intricate 3D carvings with precision CNC and handcrafted details.',
    color: '#cd853f',
    image: '/images/3d wood carving.webp',
    images: [
      '/images/3d wood carving.webp',
      '/images/wood_carving01.webp',
      '/images/wood_carving02.webp',
      '/images/wood_carving03.webp',
      '/images/wood_carving04.webp',
      '/images/wood_carving05.webp',
      '/images/wood_carving06.webp',
      '/images/wood_carving07.webp',
    ],
  },
  {
    id: 'jali-cutting',
    title: 'Jali Cutting',
    icon: Grid3x3,
    description: 'Laser-cut decorative patterns for walls, partitions, and facades.',
    color: '#ff6b6b',
    image: '/images/jali cutting.webp',
    images: [
      '/images/jali cutting.webp',
      '/images/jali cutting 2.webp',
      '/images/jali_cutting_couple.webp',
      '/images/jali_cutting_design01.webp',
      '/images/jali_cutting_design02.webp',
      '/images/jali_cutting_design03.webp',
      '/images/jali_cutting_design04.webp',
      '/images/jali_cutting_design05.webp',
      '/images/jali_cutting_design06.webp',
      '/images/jali_cutting_design07.webp',
      '/images/jali_cutting_design08.webp',
      '/images/jali_cutting_design09.webp',
      '/images/jali_cutting_design10.webp',
      '/images/jali_cutting_temple_decor.webp',
      '/images/jali_cutting_temple_decor_02.webp',
    ],
  },
  {
    id: 'hydro-dipping',
    title: 'Hydro Dipping',
    icon: Droplets,
    description: 'Water transfer printing for unique patterns on any surface.',
    color: '#4ecdc4',
    image: '/images/hydrodip.webp',
    images: [
      '/images/hydrodip.webp',
      '/images/hydrodip2.webp',
      '/images/hydro_dip01.webp',
      '/images/hydro_dip02.webp',
      '/images/hydro_dip03.webp',
      '/images/hydro_dip04.webp',
      '/images/hydro_dip05.webp',
    ],
  },
  {
    id: 'number-plates',
    title: 'Number Plates',
    icon: Hash,
    description: 'Premium custom number plates with precision finishing and durability.',
    color: '#f59e0b',
    image: '/images/number plate.webp',
    images: [
      '/images/number plate.webp',
    ],
  },
  {
    id: 'stainless-steel-plates',
    title: 'Stainless Steel Plates',
    icon: Layers,
    description: 'High-quality stainless steel plates crafted with precision for any application.',
    color: '#94a3b8',
    image: '/images/stainless steel plate..tentaive.webp',
    images: [
      '/images/stainless steel plate..tentaive.webp',
    ],
  },
  {
    id: 'epoxy-resin',
    title: 'Epoxy Resin Art',
    icon: Waves,
    description: 'Stunning epoxy resin creations — tables, décor, and custom art pieces with a glass-like finish.',
    color: '#4ade80',
    image: '/images/epoxyResin01.webp',
    images: [
      '/images/epoxyResin01.webp',
      '/images/epoxyResin02.webp',
      '/images/epoxyResin03.webp',
      '/images/epoxyResin04.webp',
      '/images/epoxyResin05.webp',
    ],
  },
  {
    id: 'vinyl-foam-board',
    title: 'Vinyl Foam Board',
    icon: Layers,
    description: 'Durable, lightweight vinyl foam boards for signage, displays, and promotional materials.',
    color: '#60a5fa',
    image: '/images/VinylFoamBoard12.webp',
    images: [
      '/images/VinylFoamBoard01.webp',
      '/images/VinylFoamBoard02.webp',
      '/images/VinylFoamBoard03.webp',
      '/images/VinylFoamBoard04.webp',
      '/images/VinylFoamBoard05.webp',
      '/images/VinylFoamBoard06.webp',
      '/images/VinylFoamBoard07.webp',
      '/images/VinylFoamBoard08.webp',
      '/images/VinylFoamBoard09.webp',
      '/images/VinylFoamBoard10.webp',
      '/images/VinylFoamBoard11.webp',
      '/images/VinylFoamBoard12.webp',
    ],
  },
  {
    id: 'car-wash',
    title: 'Car Wash & Detailing',
    icon: Sparkles,
    description: 'Professional car wash and detailing services to keep your vehicle spotless and showroom-ready.',
    color: '#38bdf8',
    image: '/images/CarWash01.webp',
    images: [
      '/images/CarWash01.webp',
      '/images/carWash02.webp',
    ],
  },
  {
    id: 'name-plate',
    title: 'Custom Name Plates',
    icon: Tag,
    description: 'Elegant custom name plates for homes, offices, and businesses — crafted in metal, acrylic, and wood.',
    color: '#e879f9',
    image: '/images/name_plate09.webp',
    images: [
      '/images/House name.webp',
      '/images/name_plate01.webp',
      '/images/name_plate02.webp',
      '/images/name_plate03.webp',
      '/images/name_plate04.webp',
      '/images/name_plate05.webp',
      '/images/name_plate06.webp',
      '/images/name_plate07.webp',
      '/images/name_plate08.webp',
      '/images/name_plate09.webp',
      '/images/name_plate10.webp',
      '/images/name_plate11.webp',
      '/images/name_plate12.webp',
      '/images/name_plate13.webp',
      '/images/name_plate14.webp',
    ],
  },
  {
    id: 'ppf',
    title: 'PPF (Paint Protection Film)',
    icon: Shield,
    description: 'Invisible armour for your car — PPF shields your paint from scratches, chips, and UV damage.',
    color: '#fb923c',
    image: '/images/bmw car wrap 2.webp',
    images: [
      '/images/bmw car wrap 2.webp',
      '/images/bmw car wrap.webp',
    ],
  },
];

const ServiceCard = ({ service, index, onClick }) => {
  const photoCount = service.images?.length ?? 1;
  return (
    <motion.div
      className="relative group overflow-hidden rounded-2xl cursor-pointer"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      style={{ border: `1px solid rgba(255,255,255,0.08)` }}
      onClick={onClick}
    >
      {/* Image */}
      <div className="relative h-56 overflow-hidden">
        <img
          src={service.image}
          alt={service.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />
        {/* Hover overlay — "View Gallery" */}
        <div
          className="absolute inset-0 flex flex-col items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{ background: `rgba(0,0,0,0.55)` }}
        >
          <span className="text-white text-sm font-semibold tracking-wide">View Gallery</span>
          {photoCount > 1 && (
            <span className="text-xs px-3 py-1 rounded-full" style={{ background: 'rgba(212,175,55,0.25)', color: '#D4AF37', border: '1px solid rgba(212,175,55,0.4)' }}>
              {photoCount} photos
            </span>
          )}
        </div>
      </div>

      {/* Content */}
      <div
        className="p-6 transition-all duration-300"
        style={{
          background: 'rgba(255,255,255,0.03)',
          borderTop: `2px solid transparent`,
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.borderTopColor = service.color;
          e.currentTarget.style.boxShadow = `0 0 20px ${service.color}30`;
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.borderTopColor = 'transparent';
          e.currentTarget.style.boxShadow = 'none';
        }}
      >
        <div className="flex items-center gap-3 mb-3">
          <motion.div
            className="p-2 rounded-lg"
            style={{ backgroundColor: `${service.color}20` }}
            whileHover={{ scale: 1.2, rotate: 10 }}
          >
            <service.icon 
              size={28} 
              style={{ color: service.color }}
              strokeWidth={2}
            />
          </motion.div>
          <h3 className="text-xl font-bold text-white">{service.title}</h3>
        </div>
        <p className="text-text-muted text-sm mb-4">{service.description}</p>
        <a
          href={`https://wa.me/918928777727?text=Hi%20RAJ%20ARTZ%2C%20I%20am%20interested%20in%20your%20${encodeURIComponent(service.title)}%20service.%20Please%20provide%20details%20and%20pricing.`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-semibold transition-colors duration-200"
          style={{ color: service.color }}
          onClick={(e) => e.stopPropagation()}
        >
          Get Quote →
        </a>
      </div>
    </motion.div>
  );
};

export const Services = () => {
  const [selectedService, setSelectedService] = useState(null);

  return (
    <section id="services" className="py-24 px-6 lg:px-8 max-w-7xl mx-auto">
      <motion.div
        className="text-center mb-16"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-4 gold-text">Our Services</h2>
        <p className="text-text-muted text-lg max-w-2xl mx-auto">
          Premium fabrication solutions crafted with passion and precision
        </p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service, index) => (
          <ServiceCard
            key={service.id}
            service={service}
            index={index}
            onClick={() => setSelectedService(service)}
          />
        ))}
      </div>

      <AnimatePresence>
        {selectedService && (
          <ServiceModal
            service={selectedService}
            onClose={() => setSelectedService(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
};
