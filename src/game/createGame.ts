import * as Phaser from 'phaser';
import { MainScene } from './MainScene';

export const WIDTH = 800;
export const HEIGHT = 600;

export function createGame(parent: HTMLElement, onGameOver: (score: number) => void) {
  return new Phaser.Game({
    type: Phaser.AUTO,
    parent,
    width: WIDTH,
    height: HEIGHT,
    backgroundColor: '#1e293b',
    // 화면 크기에 맞춰 비율을 유지하며 확대/축소
    scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH },
    physics: { default: 'arcade' },
    scene: new MainScene(onGameOver),
  });
}
