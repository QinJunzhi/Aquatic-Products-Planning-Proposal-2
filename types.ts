
import React from 'react';

export interface NavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  path: string;
}

export interface BrandMetric {
  name: string;
  value: number;
}

export interface ProductItem {
  id: number;
  name: string;
  category: string;
  price: string;
  description: string;
  image: string;
}