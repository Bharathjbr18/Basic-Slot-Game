import './style.css';
import Phaser from 'phaser';
import { CANVAS } from './config/layout';
import { createRng } from './engine/rng';
import { Session } from './engine/session';
import { EndScene } from './game/EndScene';
import { SlotScene } from './game/SlotScene';
import { SoundFx } from './game/sound';
import { StartScene } from './game/StartScene';
import { Hud } from './ui/hud';

/** `?seed=123` makes every spin reproducible, handy for demos and bug reports. */
function readSeed(): number {
  const raw = new URLSearchParams(window.location.search).get('seed');
  const seed = raw === null ? NaN : Number(raw);
  return Number.isFinite(seed) ? seed : Date.now();
}

const session = new Session();
const sound = new SoundFx();

const hud = new Hud({
  onSpin: () => void slotScene.spin(),
  onBetChange: (delta) => slotScene.changeBet(delta),
  onMuteToggle: () => sound.toggleMute(),
});
const slotScene = new SlotScene({ session, hud, sound, rng: createRng(readSeed()) });

new Phaser.Game({
  type: Phaser.AUTO,
  parent: 'game',
  width: CANVAS.width,
  height: CANVAS.height,
  transparent: true,
  scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH },
  // The first scene in the list (Start) runs first.
  scene: [new StartScene({ session }), slotScene, new EndScene({ session })],
});
