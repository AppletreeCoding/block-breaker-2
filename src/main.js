import Game from "./game/game.js";

const canvas = document.getElementById("game-canvas");
const hud = document.getElementById("hud");
const message = document.getElementById("message");

const game = new Game(canvas, { hudElement: hud, messageElement: message });

window.addEventListener("DOMContentLoaded", () => {
  game.init();
  game.start();

  window.addEventListener("resize", () => {
    game.resize();
  });
});

export default game;
