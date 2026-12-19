/** Shared look and layout for the Start and End scenes and the in-game END GAME button. */
export const SCENES = { start: 'start', slot: 'slot', end: 'end' } as const;

export const UI_FONT = 'system-ui, sans-serif';

export const UI_COLORS = {
  background: 0x0d0a24,
  panel: 0x1c1545,
  border: 0x5b52b3,
  line: 0x322a75,
  accent: 0xf08a2c,
  accentHover: 0xffa24d,
  accentText: '#f08a2c',
  onAccent: '#1a1038',
  text: '#e8e6ff',
  muted: '#9a95c9',
  success: '#6ee7a0',
  outline: '#1a1038',
} as const;

/** Top-right corner of the 816x624 canvas, clear of the machine art and the lever. */
export const END_BUTTON = { x: 752, y: 36, width: 108, height: 40 } as const;

export const FADE_MS = 220;
