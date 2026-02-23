import React from 'react';

export const Skeleton = ({ className = '', style = {} }) => (
  <div
    className={`animate-pulse bg-gradient-to-r from-accent-gold/20 via-accent-gold/10 to-bg-primary/10 rounded ${className}`}
    style={{ minHeight: '1.5rem', ...style }}
  />
);
