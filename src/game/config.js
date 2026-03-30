export const CONFIG = {
  canvas: {
    width: 800,
    height: 600
  },

  paddle: {
    width: 120,
    height: 16,
    speed: 420,
    color: "#d0e8ff"
  },

  ball: {
    radius: 10,
    speed: 320,
    color: "#ffee33"
  },

  bricks: {
    rows: 5,
    cols: 10,
    width: 70,
    height: 26,
    spacing: 9,
    topOffset: 70,
    leftOffset: 0
  },

  gameplay: {
    startingLives: 3,
    scorePerBrick: 100,
    levelSpeedMultiplier: 1.1
  }
};
