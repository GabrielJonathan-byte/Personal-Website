// Copy the GitHub profile link from the hero box.
const copyButton = document.getElementById("copy");

copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText("https://github.com/GabrielJonathan-byte");
    copyButton.textContent = "Tersalin";
  } catch {
    copyButton.textContent = "Gagal menyalin";
  }
  setTimeout(() => (copyButton.textContent = "Salin"), 2000);
});
