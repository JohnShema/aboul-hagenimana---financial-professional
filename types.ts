import React from 'react';

export interface NavLinkInfo {
  path: string;
  label: string;
}

export interface Service {
  id: string;
  title: string;
  icon: React.ReactNode;
  shortDescription: string;
  longDescription: string;
  benefits: string[];
}

export interface Testimonial {
  id: number;
  quote: string;
  name: string;
  title: string;
}

export interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  imageUrl: string;
  publishedDate: string;
  content: string;
}