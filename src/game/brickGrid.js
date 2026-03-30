import Brick from "./brick.js";

const BRICK_COLORS = ["#ff0055", "#ff8c00", "#41bc00", "#0099ff", "#d000ff"];

export default class BrickGrid {
  constructor(config, canvasWidth) {
    this.config = config;
    this.canvasWidth = canvasWidth;
    this.bricks = [];
    this.reset(1);
  }

  getNumRowsForLevel(level) {
    return Math.min(this.config.rows + level - 1, 8);
  }

  getNumColsForLevel(level) {
    return Math.min(this.config.cols + Math.floor((level - 1) / 2), 12);
  }

  reset(level = 1) {
    this.bricks = [];
    const rows = this.getNumRowsForLevel(level);
    const cols = this.getNumColsForLevel(level);
    const { width, height, spacing, topOffset } = this.config;

    const totalWidth = cols * width + (cols - 1) * spacing;
    const offsetX = Math.max((this.canvasWidth - totalWidth) / 2, 0);

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = offsetX + c * (width + spacing);
        const y = topOffset + r * (height + spacing);
        const color = BRICK_COLORS[(r + level - 1) % BRICK_COLORS.length];
        this.bricks.push(new Brick(x, y, width, height, color));
      }
    }
  }

  get aliveCount() {
    return this.bricks.filter(b => !b.isDestroyed).length;
  }

  checkCollision(ball) {
    for (const brick of this.bricks) {
      if (brick.intersects(ball.x, ball.y, ball.radius)) {
        if (!brick.isDestroyed) {
          brick.isDestroyed = true;
          return brick;
        }
      }
    }
    return null;
  }

  render(ctx) {
    this.bricks.forEach(brick => brick.render(ctx));
  }
}
