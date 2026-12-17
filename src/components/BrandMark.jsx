import React from 'react';
import { CONTACT_INFO } from '../data/projects';

export default function BrandMark({ className = '' }) {
  if (CONTACT_INFO.logoSvg) {
    return (
      <img
        src={CONTACT_INFO.logoSvg}
        alt={CONTACT_INFO.name}
        className={`brand-logo-img ${className}`}
      />
    );
  }
  return <span className={`brand-wordmark-fallback ${className}`}>{CONTACT_INFO.name}</span>;
}
