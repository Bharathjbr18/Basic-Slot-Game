import Phaser from 'phaser';
import { UI_COLORS, UI_FONT } from '../config/ui';

type Variant = 'primary' | 'secondary';

const PALETTE = {
  primary: { fill: UI_COLORS.accent, hover: UI_COLORS.accentHover, text: UI_COLORS.onAccent, border: null },
  secondary: { fill: UI_COLORS.panel, hover: UI_COLORS.line, text: UI_COLORS.text, border: UI_COLORS.border },
} as const;

export interface ButtonOptions {
  x: number;
  y: number;
  width: number;
  height: number;
  label: string;
  onClick(): void;
  variant?: Variant;
  fontSize?: number;
  depth?: number;
}

export interface Button {
  setEnabled(enabled: boolean): void;
}

/** Rounded canvas button with hover, press and disabled states. */
export function addButton(scene: Phaser.Scene, options: ButtonOptions): Button {
  const { x, y, width, height, label, onClick, variant = 'primary', fontSize = 28, depth = 10 } = options;
  const palette = PALETTE[variant];

  const face = scene.add.graphics();
  const text = scene.add
    .text(0, 0, label, { fontFamily: UI_FONT, fontSize: `${fontSize}px`, fontStyle: 'bold', color: palette.text })
    .setOrigin(0.5);
  const hit = scene.add.zone(0, 0, width, height);
  scene.add.container(x, y, [face, text, hit]).setDepth(depth);

  let enabled = true;
  let pressed = false;

  const draw = (fill: number): void => {
    face.clear().fillStyle(fill, 1).fillRoundedRect(-width / 2, -height / 2, width, height, 12);
    if (palette.border !== null) {
      face.lineStyle(2, palette.border, 1).strokeRoundedRect(-width / 2, -height / 2, width, height, 12);
    }
  };

  const scaleTo = (scale: number): void => {
    scene.tweens.killTweensOf([face, text]);
    scene.tweens.add({ targets: [face, text], scale, duration: 90, ease: 'Quad.easeOut' });
  };

  draw(palette.fill);
  hit
    .setInteractive({ useHandCursor: true })
    .on('pointerover', () => { draw(palette.hover); scaleTo(1.05); })
    .on('pointerout', () => { pressed = false; draw(palette.fill); scaleTo(1); })
    .on('pointerdown', () => { pressed = true; scaleTo(0.96); })
    .on('pointerup', () => {
      scaleTo(1.05);
      if (!pressed) return;
      pressed = false;
      onClick();
    });

  return {
    setEnabled(value: boolean): void {
      if (value === enabled) return;
      enabled = value;
      pressed = false;
      scene.tweens.killTweensOf([face, text]);
      face.setScale(1).setAlpha(value ? 1 : 0.4);
      text.setScale(1).setAlpha(value ? 1 : 0.5);
      draw(palette.fill);
      if (value) hit.setInteractive({ useHandCursor: true });
      else hit.disableInteractive();
    },
  };
}
