// Pixel characters walking across the band below the hero.
(() => {
  const canvas = document.getElementById("parade");
  const context = canvas.getContext("2d");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

  const SCALE = 3; // CSS pixels per canvas pixel
  const GAP = 32; // distance between characters
  const SPEED = 18; // canvas pixels per second
  const LOOKS = [
    { skin: "#f1c9a5", hair: "#ffd25a", shirt: "#2b62e8" },
    { skin: "#c99672", hair: "#05050a", shirt: "#ff5fa2" },
    { skin: "#8d5a3b", hair: "#6cc4ff", shirt: "#a98bff" },
    { skin: "#9be08a", hair: "#ffffff", shirt: "#15151f" },
  ];

  function draw(color, x, y, width, height) {
    context.fillStyle = color;
    context.fillRect(x, y, width, height);
  }

  function drawWalker({ skin, hair, shirt }, x, step) {
    const y = 3 + step; // small bounce on every other step
    draw(hair, x, y, 8, 3);
    draw(skin, x + 1, y + 3, 6, 5);
    draw("#04040f", x + 4, y + 4, 1, 1);
    draw("#04040f", x + 6, y + 4, 1, 1);
    draw(shirt, x + 1, y + 8, 6, 6);
    draw(skin, x + (step ? 6 : 1), y + 10, 1, 3);

    const legs = step ? [0, 6] : [2, 4];
    legs.forEach((offset) => draw("#05050a", x + offset, y + 14, 2, 4 - step));
  }

  function render(time) {
    const width = Math.ceil(canvas.clientWidth / SCALE);
    if (canvas.width !== width) canvas.width = width;
    context.clearRect(0, 0, canvas.width, canvas.height);

    const seconds = reducedMotion.matches ? 0 : time / 1000;
    const count = Math.ceil(width / GAP) + 1;

    for (let i = 0; i < count; i++) {
      const x = Math.floor((i * GAP + seconds * SPEED) % (count * GAP)) - 12;
      const step = reducedMotion.matches ? 0 : Math.floor(seconds * 5 + i) % 2;
      drawWalker(LOOKS[i % LOOKS.length], x, step);
    }
    requestAnimationFrame(render);
  }

  requestAnimationFrame(render);
})();
