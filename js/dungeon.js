// Animated battle: the student shoots at a bug monster.
(() => {
  const context = document.getElementById("battle").getContext("2d");
  const draw = (color, x, y, w, h) => {
    context.fillStyle = color;
    context.fillRect(x, y, w, h);
  };
  let frame = 0;

  function render() {
    const bob = Math.floor(frame / 5) % 2;
    const shot = (frame * 6) % 120;
    const hit = shot > 108;

    draw("#04040f", 0, 0, 240, 90);
    for (let x = 0; x < 240; x += 30) draw("#170c2c", x, 8, 16, 66); // pillars
    for (let x = 0; x < 240; x += 12) draw("#5b3f91", x, 74, 11, 5); // floor
    draw("#2a1a48", 0, 79, 240, 11);

    // Student
    draw("#05050a", 44, 46 + bob, 11, 7);
    draw("#c99672", 46, 51 + bob, 9, 8);
    draw("#6cc4ff", 51, 53 + bob, 4, 2); // glasses
    draw("#15151f", 43, 59 + bob, 13, 10);
    draw("#a98bff", 55, 61 + bob, 8, 3); // blaster
    draw("#0d1330", 45, 69, 4, 5);
    draw("#0d1330", 51, 69, 4, 5);

    // Projectile
    draw("#ffd25a", 64 + shot, 61, 6, 3);

    // Bug monster
    const color = hit ? "#ffffff" : "#ff5fa2";
    draw(color, 176, 44 - bob, 30, 24);
    draw(color, 180, 36 - bob, 3, 8);
    draw(color, 199, 36 - bob, 3, 8);
    draw("#04040f", 181, 51 - bob, 6, 6);
    draw("#04040f", 195, 51 - bob, 6, 6);
    for (let x = 178; x < 206; x += 9) draw("#a13a70", x, 68 - bob, 4, 6 + bob);

    // Health bar
    draw("#3b2a5c", 176, 26, 30, 4);
    draw("#ff5fa2", 176, 26, 30 - (Math.floor(frame / 20) % 6) * 5, 4);
  }

  render();
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    setInterval(() => {
      frame += 1;
      render();
    }, 100);
  }
})();
