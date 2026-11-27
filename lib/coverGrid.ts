// Animated cover grid: falling blocks made of the Figma bars (Breathe ESG Reskin, frame 1819:2; colours from node 1816:5016).
// Geometry is in artwork units (2400 × 1800); the canvas scales it like object-fit: cover.

export const GRID = {
  width: 2400,
  height: 1800,
  bg: '#080B12',
  cols: 24,
  rows: 109,
  x0: 48,
  dx: 97,
  y0: 32,
  dy: 16,
  barW: 73,
  barH: 8,
  base: 'rgba(255,255,255,0.04)',
};

/**
 * Which cover animation to show. Each style lives in its own file in `components/covers/`.
 * 'blocks' = falling blocks (the user's approved favourite; keep it, it is the fallback).
 * 'wave'   = breathing wave: the grid brightens and dims like a slow breath.
 */
export type CoverStyle = 'blocks' | 'wave';
export const COVER_STYLE: CoverStyle = 'wave';

/** Settings for the breathing wave. Tune here. */
export const BREATH = {
  cycleMinMs: 9500, // each breath lasts a slightly different time, between these two
  cycleMaxMs: 12000,
  spreadMs: 1800, // how long the breath takes to travel from the centre to the edges
  drift: 0.01, // how fast the shapes slowly move
  depthMin: 0.3, // some breaths are shallow, some deep: share of bars lit at the top of a breath
  depthMax: 0.44,
  fullOut: 0.14, // share still glowing at the bottom of a breath
  morph: 0.5, // share of the breath spent morphing into the next shape (0.5 = the whole out-breath)
  colourSize: 900, // size of the colour areas (green, blue, lilac) that drift across the grid
  colourDrift: 0.012, // how fast colours shift
  twinkle: 0, // share of lit bars that briefly sparkle at the top of each breath
  titleLeakShare: 0.1, // behind the title words, only this share of bars may show colour...
  titleLeak: 0.1, // ...and only this faintly (0 to 1). The words always sit on dark.
  titleFade: 150, // px: how softly the dark area around the title words fades into the colour around it
  titleWobble: 140, // px: how uneven that edge is, so it never looks like a perfect box
  cornerBoost: 0.14, // extra colour in the bottom right, beside the title, so that corner is never empty
};

/** Motion settings for the falling blocks. Tune here. */
export const COVER_MOTION = {
  barsPerBlock: 4, // one block = 4 bars stacked (one column wide)
  fallSpeed: 6.5, // top falling speed, in blocks per second
  settle: 5, // how softly a piece slows down as it lands (higher = snappier)
  glide: 3.2, // how quickly a piece drifts sideways into its column while falling
  spawnMinMs: 380, // gap between new pieces (random between min and max)
  spawnMaxMs: 900,
  perColumns: 5, // roughly one piece in the air for every 5 visible columns
  maxFill: 0.45, // when the stack is taller than this share of the space, the bottom row clears
  flashMs: 260, // a full row lights up...
  clearMs: 420, // ...then fades away, and everything above slides down
};

/** Solid colours from Figma node 1816:5016 (near-whites removed). */
export const COVER_PALETTE = [
  '#92DE70', '#A1E693', '#C6E9BF', '#BBE7B8', '#C2DFDC', '#CBEBC3', '#C9E7CC', '#BCE9B5', '#CAEBBD', '#D3DDDF',
  '#C2DCE5', '#AED7DD', '#9BD8C8', '#9DD3D0', '#B0D7E4', '#95CAE0', '#9ED2C7', '#CCEABA', '#AEE496', '#86D279',
  '#7DD53C', '#8DD95D', '#8FDF51', '#C2E2C3', '#97C2DC', '#9ACBDF', '#78C0E1', '#C8E0E4', '#A0D0E2', '#7DC1E1',
  '#8DDE6E', '#ACE6A1', '#C8E9BE', '#CAEABF', '#C1E9B8', '#A2D0E1', '#8DC7DF', '#B0D8E3', '#A2D3D6', '#ADDBC8',
  '#A4DE7D', '#84D64B', '#9ACC82', '#8ED65E', '#85D846', '#8FC8DE', '#BBDBE5', '#A9D3E3', '#87C5E0', '#C3E6B8',
  '#D5EACE', '#B3E8A9', '#CFEAC8', '#BEE0D1', '#DADAE3', '#99CDE0', '#84C3DE', '#ACD5DF', '#AEE4B0', '#A6E496',
  '#9BE490', '#94E386', '#85DB69', '#A3D1DE', '#7BC0E0', '#7BC1E1', '#ABD4E3', '#B6D6E3', '#C6E6C6', '#B7E6B5',
  '#BCEAB0', '#A1E38C', '#94CBE2', '#90C8DF', '#7FBFDD', '#83C6E2', '#81C5DF', '#75BEE1', '#BCE7AC', '#B8E6A9',
  '#D7EAD3', '#BDE1CB', '#C2EAB6', '#9BCEE4', '#BADCDE', '#D5B8DF', '#92CAE1', '#8BC7E1', '#96CCE1', '#8CDE73',
  '#9FE48B', '#A0E083', '#C2ECBD', '#A8DAC6', '#77BEE1', '#8AC9E4', '#7CC1E0', '#8ADD75', '#9BDF82', '#96E58B',
  '#ADE2A6', '#B6E6AF', '#BFDDD2', '#BDD9E4', '#A7D3E1', '#90C9DF', '#85C5DF', '#90C6DD', '#81C4E2', '#B1DEC4',
  '#B9E6AF', '#8AD867', '#B7E3B7', '#C0E5CA', '#A9E4AD', '#90D885', '#9CDF8C', '#93CDE3', '#CFD5E1', '#92DE7B',
  '#B2E7A6', '#ACE48F', '#79BCD9', '#BAEAB0', '#ABE8A2', '#C0DED8', '#8ECDCF', '#A0D7C9', '#98CFD5', '#B1DBCB',
  '#CED1E1', '#C3EAB6', '#A6E69B', '#ABE793', '#A9E48B', '#B2E697', '#BCDFB0', '#BEE5AC', '#A9D9C3', '#9ACFD2',
  '#A0D5D5', '#91CBD8', '#93C8E0', '#99DDA5', '#AEDDC2', '#C8D4E1', '#C6EAB7', '#9ADF6E', '#93DF77', '#A3E592',
  '#95DB70', '#7CD34A', '#94E181', '#A5DDB7', '#9AD1CF', '#9ECDE1', '#C1EBB2', '#C7EBB9', '#AAE498', '#A0E28D',
  '#75BDDF', '#B5D9E2', '#88D866', '#C3ACD0', '#CFBED9', '#7AD033', '#7AD033', '#7AD033', '#DBCBE5', '#93E151',
];
