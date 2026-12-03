import * as Phaser from 'phaser';
import { HEIGHT, WIDTH } from './createGame';

const PLAYER_SPEED = 320;
const ENEMY_SPEED = 180;

type Ball = Phaser.GameObjects.Arc & { body: Phaser.Physics.Arcade.Body };

// 게임 규칙은 이 파일에서 수정
export class MainScene extends Phaser.Scene {
  private player!: Ball;
  private star!: Ball;
  private enemies!: Phaser.GameObjects.Group;
  private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;
  private scoreText!: Phaser.GameObjects.Text;
  private score = 0;
  private isOver = false;

  constructor(private readonly onGameOver: (score: number) => void) {
    super('main');
  }

  create() {
    // 이미지 파일 없이 도형으로 시작. 에셋은 public/ 폴더에 추가
    this.player = this.addBall(WIDTH / 2, HEIGHT / 2, 18, 0x38bdf8);
    this.player.body.setCollideWorldBounds(true);
    this.star = this.addBall(0, 0, 12, 0xfacc15);
    this.moveStar();
    this.enemies = this.add.group();
    this.addEnemy();
    this.cursors = this.input.keyboard!.createCursorKeys();
    this.scoreText = this.add.text(16, 16, '점수: 0', { fontSize: '24px' });

    this.physics.add.overlap(this.player, this.star, () => this.collectStar());
    this.physics.add.overlap(this.player, this.enemies, () => this.endGame());
  }

  update() {
    const { left, right, up, down } = this.cursors;
    const pointer = this.input.activePointer;
    const body = this.player.body;

    if (pointer.isDown) {
      const distance = Phaser.Math.Distance.Between(this.player.x, this.player.y, pointer.x, pointer.y);
      // 목표에 거의 도착하면 정지해 떨림 방지
      if (distance > 8) this.physics.moveTo(this.player, pointer.x, pointer.y, PLAYER_SPEED);
      else body.setVelocity(0);
      return;
    }

    body.setVelocity(Number(right.isDown) - Number(left.isDown), Number(down.isDown) - Number(up.isDown));
    // 대각선 이동이 더 빨라지지 않도록 정규화
    body.velocity.normalize().scale(PLAYER_SPEED);
  }

  private addBall(x: number, y: number, radius: number, color: number) {
    const ball = this.add.circle(x, y, radius, color);
    this.physics.add.existing(ball);
    (ball as Ball).body.setCircle(radius);
    return ball as Ball;
  }

  private moveStar() {
    this.star.body.reset(Phaser.Math.Between(40, WIDTH - 40), Phaser.Math.Between(60, HEIGHT - 40));
  }

  private addEnemy() {
    // 플레이어 반대편 위쪽 모서리에서 생성
    const x = this.player.x < WIDTH / 2 ? WIDTH - 30 : 30;
    const enemy = this.addBall(x, 30, 14, 0xef4444);
    this.enemies.add(enemy);
    const angle = Phaser.Math.FloatBetween(0.4, 1.2);
    const direction = x < WIDTH / 2 ? 1 : -1;
    enemy.body
      .setCollideWorldBounds(true)
      .setBounce(1)
      .setVelocity(Math.cos(angle) * ENEMY_SPEED * direction, Math.sin(angle) * ENEMY_SPEED);
  }

  private collectStar() {
    this.score += 10;
    this.scoreText.setText(`점수: ${this.score}`);
    this.moveStar();
    // 50점마다 적 추가
    if (this.score % 50 === 0) this.addEnemy();
  }

  private endGame() {
    if (this.isOver) return;
    this.isOver = true;
    this.physics.pause();
    this.onGameOver(this.score);
  }
}
