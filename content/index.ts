import type { Page } from '@/lib/types';
import introduction from './introduction';
import strategy from './strategy';
import products from './products';
import logo from './logo';
import color from './color';
import typography from './typography';
import graphics from './graphics';
import iconography from './iconography';
import dataVis from './data-visualisation';
import motion from './motion';
import language from './language';
import presentations from './presentations';
import social from './social-media';
import applications from './applications';
import ai from './made-with-ai';
import resources from './resources';

export const PAGES: Page[] = [
  introduction, strategy, products, logo, color, typography, graphics, iconography,
  dataVis, motion, language, presentations, social, applications, ai, resources,
];

export const getPage = (slug: string) => PAGES.find((p) => p.slug === slug);
