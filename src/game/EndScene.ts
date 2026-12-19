import Phaser from 'phaser';
import { CANVAS } from '../config/layout';
import { SCENES, UI_COLORS, UI_FONT } from '../config/ui';
import type { Session } from '../engine/session';
import { addButton } from '../ui/button';
import { fadeIn, fadeTo } from './transition';

export interface EndSceneDeps {
  session: Session;
}

/** Data handed over by SlotScene when the player ends the run. */
export interface EndSceneData {
  balance: number;
}

const formatMoney = (value: number): string => value.toLocaleString();

/** Final balance, WITHDRAW (one use) and PLAY AGAIN. */
export class EndScene extends Phaser.Scene {
  private balance = 0;

  constructor(private readonly deps: EndSceneDeps) {
    super(SCENES.end);
  }

  init(data?: Partial<EndSceneData>): void {
    this.balance = Math.max(0, Math.floor(data?.balance ?? 0));
  }

  create(): void {
    const { width, height } = CANVAS;
    const cx = width / 2;
    this.add.rectangle(0, 0, width, height, UI_COLORS.background).setOrigin(0);

    this.add
      .text(cx, 150, 'BALANCE', { fontFamily: UI_FONT, fontSize: '26px', fontStyle: 'bold', color: UI_COLORS.muted })
      .setOrigin(0.5);

    const amount = this.add
      .text(cx, 235, formatMoney(this.balance), {
        fontFamily: UI_FONT, fontSize: '104px', fontStyle: 'bold', color: UI_COLORS.accentText, stroke: UI_COLORS.outline, strokeThickness: 8,
      })
      .setOrigin(0.5);

    const confirmation = this.add
      .text(cx, 322, 'Withdrawn', { fontFamily: UI_FONT, fontSize: '28px', fontStyle: 'bold', color: UI_COLORS.success })
      .setOrigin(0.5)
      .setAlpha(0);

    const withdraw = addButton(this, {
      x: cx, y: 410, width: 300, height: 70, label: 'WITHDRAW', fontSize: 30,
      onClick: () => {
        withdraw.setEnabled(false);
        const counter = { value: this.balance };
        this.balance = 0;
        this.tweens.add({
          targets: counter,
          value: 0,
          duration: 600,
          ease: 'Cubic.easeOut',
          onUpdate: () => amount.setText(formatMoney(Math.round(counter.value))),
          onComplete: () => amount.setText(formatMoney(0)),
        });
        this.tweens.add({ targets: confirmation, alpha: 1, delay: 300, duration: 300 });
      },
    });
    if (this.balance === 0) withdraw.setEnabled(false);

    const playAgain = addButton(this, {
      x: cx, y: 500, width: 300, height: 70, label: 'PLAY AGAIN', variant: 'secondary', fontSize: 30,
      onClick: () => {
        playAgain.setEnabled(false);
        withdraw.setEnabled(false);
        this.deps.session.reset();
        fadeTo(this, SCENES.slot);
      },
    });

    fadeIn(this);
  }
}
