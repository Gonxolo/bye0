/** The visualizers a Player can show. The web app maps each one to a MilkDrop preset. */
export const VISUALS = [
	'sunset',
	'storm',
	'fata-morgana',
	'liquid-gold',
	'neon-mandala',
	'rings',
	'hurricane',
	'stained-glass',
	'jelly',
	'fractal',
	'electricity',
	'speed',
	'amber',
	'ghost-city',
	'bubbles',
	'mosaic'
] as const;
export type VisualId = (typeof VISUALS)[number];
