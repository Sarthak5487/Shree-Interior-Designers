import React from 'react';

export interface Project {
  id: string;
  title: string;
  category: 'residential' | 'commercial';
  image: string;
  description: string;
  features: string[];
  area: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  features: string[];
  iconName: string;
}

export interface PosterTheme {
  id: string;
  name: string;
  bgClass: string;
  bgStyle?: React.CSSProperties;
  textPrimary: string;
  textSecondary: string;
  accentText: string;
  accentBg: string;
  borderClass: string;
}

export interface PosterConfig {
  headline: string;
  subhead: string;
  phone: string;
  email: string;
  locationText: string;
  themeId: string;
  selectedLayout: 'modern' | 'editorial' | 'bold';
  featuredService: 'all' | 'residential' | 'commercial';
}

export interface EstimateItem {
  id: string;
  name: string;
  basePricePerSqFt: number;
  unit: string;
  description: string;
}
