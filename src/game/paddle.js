export default class Paddle {
  constructor(config, canvasWidth, canvasHeight) {
    this.width = config.width;
    this.height = config.height;
    this.speed = config.speed;
    this.color = config.color;

    this.canvasWidth = canvasWidth;
    this.canvasHeight = canvasHeight;

    this.reset();
  }

  reset() {
    this.x = (this.canvasWidth - this.width) / 2;
    this.y = this.canvasHeight - this.height - 18;
    this.velocity = 0;
  }

  update(input, dt) {
    this.velocity = 0;
    if (input.left) this.velocity = -this.speed;
    if (input.right) this.velocity = this.speed;

    this.x += this.velocity * dt;

    if (this.x < 0) this.x = 0;
    if (this.x + this.width > this.canvasWidth) this.x = this.canvasWidth - this.width;
  }

  render(ctx) {
    const gradient = ctx.createLinearGradient(this.x, this.y, this.x + this.width, this.y + this.height);
    gradient.addColorStop(0, this.color);
    gradient.addColorStop(1, "#a6d1ff");
    ctx.fillStyle = gradient;

    const radius = Math.min(10, this.height * 0.7);
    ctx.beginPath();
    ctx.moveTo(this.x + radius, this.y);
    ctx.lineTo(this.x + this.width - radius, this.y);
    ctx.quadraticCurveTo(this.x + this.width, this.y, this.x + this.width, this.y + radius);
    ctx.lineTo(this.x + this.width, this.y + this.height - radius);
    ctx.quadraticCurveTo(this.x + this.width, this.y + this.height, this.x + this.width - radius, this.y + this.height);
    ctx.lineTo(this.x + radius, this.y + this.height);
    ctx.quadraticCurveTo(this.x, this.y + this.height, this.x, this.y + this.height - radius);
    ctx.lineTo(this.x, this.y + radius);
    ctx.quadraticCurveTo(this.x, this.y, this.x + radius, this.y);
    ctx.closePath();
    ctx.fill();

    ctx.lineWidth = 2;
    ctx.strokeStyle = "#ffffff70";
    ctx.stroke();
  }

  getBounds() {
    return { x: this.x, y: this.y, width: this.width, height: this.height };
  }
}
