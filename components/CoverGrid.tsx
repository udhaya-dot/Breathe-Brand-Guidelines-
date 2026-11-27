'use client';

import { COVER_STYLE } from '@/lib/coverGrid';
import FallingBlocks from './covers/FallingBlocks';
import BreathingWave from './covers/BreathingWave';

/**
 * The cover animation. Picks a style by `COVER_STYLE` in `lib/coverGrid.ts`.
 * Each style is a self-contained file in `components/covers/`; new styles are added
 * alongside, never by editing FallingBlocks (the saved favourite).
 */
const STYLES = { blocks: FallingBlocks, wave: BreathingWave } as const;

export default function CoverGrid() {
  const Style = STYLES[COVER_STYLE] ?? FallingBlocks;
  return <Style />;
}
