import type { Page } from '@/lib/types';
import introduction from './introduction';
import strategy from './strategy';
import products from './products';
import logo from './logo';
import color from './color';
import typography from './typography';
import visualIdentity from './visual-identity';
import iconography from './iconography';
import dataVis from './data-visualisation';
import language from './language';
import presentations from './presentations';
import resources from './resources';

export const PAGES: Page[] = [
  introduction, strategy, products, logo, color, typography, visualIdentity, iconography,
  dataVis, language, presentations, resources,
];

export const getPage = (slug: string) => PAGES.find((p) => p.slug === slug);
