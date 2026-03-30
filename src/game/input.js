const KEY = {
  ArrowLeft: "left",
  ArrowRight: "right",
  " ": "start",
  Enter: "start"
};

export class Input {
  constructor() {
    this.left = false;
    this.right = false;
    this.start = false;

    this._keyDown = this._keyDown.bind(this);
    this._keyUp = this._keyUp.bind(this);
  }

  attach() {
    window.addEventListener("keydown", this._keyDown);
    window.addEventListener("keyup", this._keyUp);
  }

  detach() {
    window.removeEventListener("keydown", this._keyDown);
    window.removeEventListener("keyup", this._keyUp);
  }

  _keyDown(e) {
    const action = KEY[e.key];
    if (!action) return;

    if (action === "left") this.left = true;
    if (action === "right") this.right = true;
    if (action === "start") this.start = true;

    e.preventDefault();
  }

  _keyUp(e) {
    const action = KEY[e.key];
    if (!action) return;

    if (action === "left") this.left = false;
    if (action === "right") this.right = false;
    if (action === "start") this.start = false;

    e.preventDefault();
  }
}
