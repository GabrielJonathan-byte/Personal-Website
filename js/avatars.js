// Fills both rows with randomly coloured pixel avatars.
(() => {
  const pick = (list) => list[Math.floor(Math.random() * list.length)];

  function createAvatar() {
    const avatar = document.createElement("canvas");
    avatar.width = avatar.height = 12;
    const context = avatar.getContext("2d");
    const draw = (color, x, y, w, h) => {
      context.fillStyle = color;
      context.fillRect(x, y, w, h);
    };
    const skin = pick(["#f1c9a5", "#c99672", "#8d5a3b", "#9be08a"]);
    const hair = pick(["#05050a", "#ff5fa2", "#6cc4ff", "#ffd25a", "#ffffff"]);

    draw(pick(["#22123d", "#0b247a", "#3a1d5c"]), 0, 0, 12, 12);
    draw(skin, 3, 3, 6, 6);
    draw(hair, 2, 2, 8, 2);
    draw(hair, 2, 4, 1, pick([1, 3, 5]));
    draw("#04040f", 4, 5, 1, 1);
    draw("#04040f", 7, 5, 1, 1);
    draw("#7a2b3a", 5, 7, 2, 1);
    draw(pick(["#a98bff", "#2b62e8", "#15151f"]), 2, 9, 8, 3);
    return avatar;
  }

  document.querySelectorAll(".track").forEach((track) => {
    const row = Array.from({ length: 18 }, createAvatar);
    // A second identical copy makes the loop seamless.
    const copies = row.map((avatar) => {
      const copy = avatar.cloneNode();
      copy.getContext("2d").drawImage(avatar, 0, 0);
      return copy;
    });
    track.append(...row, ...copies);
  });
})();
