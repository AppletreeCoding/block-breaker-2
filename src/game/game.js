import { CONFIG } from "./config.js";
import { Input } from "./input.js";
import Paddle from "./paddle.js";
import Ball from "./ball.js";
import BrickGrid from "./brickGrid.js";

const STATE = {
  START: "start",
  PLAY: "play",
  GAMEOVER: "gameover",
  LEVEL_CLEAR: "level_clear"
};

export default class Game {
  constructor(canvas, { hudElement, messageElement }) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.hud = hudElement;
    this.message = messageElement;

    this.input = new Input();
    this.lastTime = null;
    this.rafId = null;

    this.level = 1;
    this.score = 0;
    this.lives = CONFIG.gameplay.startingLives;

    this.state = STATE.START;

    this.resize = this.resize.bind(this);
    this.loop = this.loop.bind(this);
  }

  resize() {
    const container = this.canvas.parentElement;
    if (!container) return;

    const scale = Math.min(
      container.clientWidth / CONFIG.canvas.width,
      container.clientHeight / CONFIG.canvas.height
    );

    this.canvas.style.transform = `scale(${scale})`;
    this.canvas.style.transformOrigin = "top left";
  }

  init() {
    this.canvas.width = CONFIG.canvas.width;
    this.canvas.height = CONFIG.canvas.height;
    this.resize();

    this.paddle = new Paddle(CONFIG.paddle, this.canvas.width, this.canvas.height);
    this.ball = new Ball(CONFIG.ball, this.canvas.width, this.canvas.height);
    this.brickGrid = new BrickGrid(CONFIG.bricks, this.canvas.width);

    this.ball.reset(this.paddle);

    this.input.attach();

    window.addEventListener("keydown", (e) => {
      if (e.key === " " || e.key === "Enter") {
        if (this.state === STATE.START || this.state === STATE.LEVEL_CLEAR) {
          this.startLevel();
        } else if (this.state === STATE.GAMEOVER) {
          this.resetGame();
        } else if (this.state === STATE.PLAY) {
          this.ball.launch();
        }
      }
    });

    this.updateHUD();
    this.updateMessage();
  }

  start() {
    this.lastTime = performance.now();
    this.rafId = requestAnimationFrame(this.loop);
  }

  stop() {
    cancelAnimationFrame(this.rafId);
    this.input.detach();
  }

  resetGame() {
    this.level = 1;
    this.score = 0;
    this.lives = CONFIG.gameplay.startingLives;
    this.brickGrid.reset(this.level);
    this.paddle.reset();
    this.ball.reset(this.paddle);
    this.state = STATE.START;
    this.updateHUD();
    this.updateMessage();
  }

  startLevel() {
    if (this.state === STATE.LEVEL_CLEAR) {
      this.goToNextLevel();
      return;
    }

    this.state = STATE.PLAY;
    this.ball.launch();
    this.updateMessage();
  }

  goToNextLevel() {
    this.level += 1;
    this.brickGrid.reset(this.level);
    this.ball.baseSpeed *= CONFIG.gameplay.levelSpeedMultiplier;
    this.paddle.speed *= 1.05;
    this.paddle.reset();
    this.ball.reset(this.paddle);
    this.state = STATE.PLAY;
    this.ball.launch();
    this.updateHUD();
    this.updateMessage();
  }

  updateHUD() {
    this.hud.textContent = `Score: ${this.score}   Lives: ${this.lives}   Level: ${this.level}`;
  }

  updateMessage() {
    if (this.state === STATE.START) {
      this.message.textContent = "PRESS SPACE/ENTER TO START";
      this.canvas.classList.add("game-is-starting");
      this.canvas.classList.remove("game-is-over", "game-is-cleared");
    } else if (this.state === STATE.PLAY) {
      this.message.textContent = "";
      this.canvas.classList.remove("game-is-starting", "game-is-over", "game-is-cleared");
    } else if (this.state === STATE.LEVEL_CLEAR) {
      this.message.textContent = "LEVEL CLEARED! PRESS SPACE/ENTER";
      this.canvas.classList.add("game-is-starting");
    } else if (this.state === STATE.GAMEOVER) {
      this.message.textContent = "GAME OVER! PRESS SPACE/ENTER TO RESTART";
      this.canvas.classList.add("game-is-over");
    }
  }

  loop(time) {
    const dt = Math.min((time - this.lastTime) / 1000, 0.033);
    this.lastTime = time;

    this.update(dt);
    this.render();

    this.rafId = requestAnimationFrame(this.loop);
  }

  update(dt) {
    if (this.state !== STATE.PLAY) {
      return;
    }

    this.paddle.update(this.input, dt);
    this.ball.update(dt, this.paddle, this.brickGrid, () => {
      this.score += CONFIG.gameplay.scorePerBrick;
      if (this.brickGrid.aliveCount === 0) {
        this.state = STATE.LEVEL_CLEAR;
        this.updateMessage();
      }
      this.updateHUD();
    });

    if (this.ball.y - this.ball.radius > this.canvas.height) {
      this.lives -= 1;
      if (this.lives <= 0) {
        this.state = STATE.GAMEOVER;
        this.updateMessage();
      } else {
        this.ball.reset(this.paddle);
        this.state = STATE.START;
        this.updateMessage();
      }
      this.updateHUD();
    }
  }

  render() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    this.brickGrid.render(this.ctx);
    this.paddle.render(this.ctx);
    this.ball.render(this.ctx);

    this.ctx.fillStyle = "#ffffff30";
    this.ctx.fillRect(0, 0, this.canvas.width, 2);
  }
}
