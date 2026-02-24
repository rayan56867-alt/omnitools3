
import React from 'react';

export interface Tool {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  path: string;
  category: 'finance' | 'fun' | 'dev' | 'utility' | 'image';
}

export interface CalculationResult {
  value: number;
  label: string;
}

export enum Page {
  Home = '/',
  PercentageCalculator = '/percentage-calculator',
  LoveCalculator = '/love-calculator',
  JsonTool = '/json-tool',
  PdfTool = '/pdf-tool',
  ImageCompressor = '/image-compressor',
  ImageEnhancer = '/image-enhancer',
  About = '/about',
  Privacy = '/privacy',
  Terms = '/terms',
  Disclaimer = '/disclaimer',
  Contact = '/contact'
}
