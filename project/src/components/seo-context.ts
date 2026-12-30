import { createContext } from 'react';

export interface SeoMetadata {
  title: string;
  description: string;
  canonical?: string;
  ogImage?: string;
  jsonLd?: object | object[];
  noIndex?: boolean;
}

export const SeoCollectorContext = createContext<((metadata: SeoMetadata) => void) | null>(null);
