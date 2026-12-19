import Phaser from 'phaser';
import { ASSET_FILES, CANVAS } from '../config/layout';
import { SCENES, UI_COLORS, UI_FONT } from '../config/ui';
import type { Session } from '../engine/session';
import { addButton } from '../ui/button';
import { fadeIn, fadeTo } from './transition';

export interface StartSceneDeps {
  session: Session;
}

/** First scene: game title and a START button. It also loads the game art. */
export class StartScene extends Phaser.Scene {
  constructor(private readonly deps: StartSceneDeps) {
    super(SCENES.start);
  }

  preload(): void {
    for (const [key, file] of Object.entries(ASSET_FILES)) {
      this.load.image(key, `${import.meta.env.BASE_URL}assets/${file}`);
    }
  }

  create(): void {
    const { width, height } = CANVAS;
    this.add.rectangle(0, 0, width, height, UI_COLORS.background).setOrigin(0);

    this.add
      .text(width / 2, 220, 'JACKPOT SLOTS', {
        fontFamily: UI_FONT, fontSize: '68px', fontStyle: 'bold', color: UI_COLORS.accentText, stroke: UI_COLORS.outline, strokeThickness: 8,
      })
      .setOrigin(0.5);

    const start = addButton(this, {
      x: width / 2, y: 380, width: 280, height: 76, label: 'START', fontSize: 34,
      onClick: () => {
        start.setEnabled(false);
        this.deps.session.reset();
        fadeTo(this, SCENES.slot);
      },
    });

    fadeIn(this);
  }
}
