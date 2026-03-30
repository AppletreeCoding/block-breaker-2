export default class Ball {
  constructor(config, canvasWidth, canvasHeight) {
    this.radius = config.radius;
    this.baseSpeed = config.speed;
    this.color = config.color;

    this.canvasWidth = canvasWidth;
    this.canvasHeight = canvasHeight;

    this.reset();
  }

  reset(paddle) {
    if (paddle) {
      this.x = paddle.x + paddle.width / 2;
      this.y = paddle.y - this.radius - 2;
    } else {
      this.x = this.canvasWidth / 2;
      this.y = this.canvasHeight / 2;
    }

    this.speed = this.baseSpeed;
    this.vx = 0;
    this.vy = 0;
    this.locked = true;
  }

  launch() {
    if (!this.locked) return;
    this.locked = false;
    this.vx = this.baseSpeed * (Math.random() > 0.5 ? 1 : -1);
    this.vy = -Math.abs(this.baseSpeed);
  }

  update(dt, paddle, brickGrid, onBrickHit) {
    if (this.locked) {
      this.x = paddle.x + paddle.width / 2;
      this.y = paddle.y - this.radius - 2;
      return;
    }

    this.x += this.vx * dt;
    this.y += this.vy * dt;

    // Wall collisions
    if (this.x - this.radius < 0) {
      this.x = this.radius;
      this.vx = Math.abs(this.vx);
    }
    if (this.x + this.radius > this.canvasWidth) {
      this.x = this.canvasWidth - this.radius;
      this.vx = -Math.abs(this.vx);
    }
    if (this.y - this.radius < 0) {
      this.y = this.radius;
      this.vy = Math.abs(this.vy);
    }

    // Paddle collisions
    const p = paddle.getBounds();
    if (this.y + this.radius >= p.y && this.y + this.radius <= p.y + p.height &&
        this.x >= p.x && this.x <= p.x + p.width && this.vy > 0) {
      const hitPoint = (this.x - (p.x + p.width / 2)) / (p.width / 2);
      const maxBounce = 1.2;
      this.vx = hitPoint * this.baseSpeed * maxBounce;
      this.vy = -Math.abs(this.vy);
      this.y = p.y - this.radius - 1;
    }

    // Brick collision
    const hit = brickGrid.checkCollision(this);
    if (hit) {
      onBrickHit(hit);
      this.vy *= -1;
    }
  }

  render(ctx) {
    const gradient = ctx.createRadialGradient(
      this.x - this.radius * 0.2,
      this.y - this.radius * 0.2,
      this.radius * 0.3,
      this.x,
      this.y,
      this.radius
    );
    gradient.addColorStop(0, "#ffffff");
    gradient.addColorStop(0.9, this.color);

    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fill();

    ctx.lineWidth = 1.5;
    ctx.strokeStyle = "#ffffffcc";
    ctx.stroke();
  }
}
