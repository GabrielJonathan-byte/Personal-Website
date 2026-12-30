// Pixel-art hero background: a crystal temple drawn on a low-resolution canvas.
const canvas = document.getElementById("scene");
const ctx = canvas.getContext("2d");

const rect = (color, x, y, w, h) => {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, w, h);
};

// Fixed seed so the scene looks the same on every visit.
let seed = 7;
const random = (max) => (seed = (seed * 16807) % 2147483647) % max;

function drawSky() {
  rect("#04040f", 0, 0, 240, 170);
  for (let i = 0; i < 90; i++) rect("#3b8cff", random(240), random(110), 1, 1);
}

function drawBeam() {
  for (let y = 40; y < 135; y++) {
    const half = Math.round((y - 30) / 4);
    rect("#0b247a", 120 - half, y, half * 2, 1);
    rect("#1b4dff", 120 - half / 2, y, half, 1);
  }
  rect("#bfe6ff", 119, 90, 3, 45);
}

function drawPillar(x, top) {
  rect("#0d1f66", x, top, 14, 135 - top);
  rect("#2344b8", x + 3, top, 3, 135 - top);
  rect("#2344b8", x - 3, top, 20, 5);
  rect("#2344b8", x - 3, 130, 20, 5);
}

function drawRocks() {
  for (let x = 0; x < 240; x += 6) {
    const edge = Math.abs(x - 120) / 120;
    const height = 6 + Math.round(edge ** 3 * 70) + random(10);
    rect("#08154a", x, 140 - height, 6, height);
    rect("#1638a8", x, 140 - height, 6, 2);
  }
}

function drawFloor() {
  rect("#060d30", 0, 135, 240, 35);
  for (let i = 0; i < 220; i++) {
    const y = 136 + random(34);
    rect(y < 148 ? "#2b62e8" : "#112a80", random(240), y, 5, 1);
  }
}

// A student seen from behind, facing the light.
function drawStudent() {
  rect("#05050a", 113, 116, 15, 11); // hair
  rect("#c99672", 111, 122, 2, 3); // ears
  rect("#c99672", 128, 122, 2, 3);
  rect("#c99672", 117, 127, 7, 3); // neck
  rect("#15151f", 110, 130, 21, 17); // shirt
  rect("#2b62e8", 114, 132, 13, 13); // backpack
  rect("#6cc4ff", 116, 134, 9, 2);
  rect("#0d1330", 113, 147, 6, 11); // legs
  rect("#0d1330", 122, 147, 6, 11);
}

drawSky();
drawBeam();
[[28, 55], [68, 45], [158, 45], [198, 55]].forEach(([x, top]) => drawPillar(x, top));
drawRocks();
drawFloor();
drawStudent();
