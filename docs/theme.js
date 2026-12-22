const toggle = document.getElementById("theme");
function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  toggle.textContent = theme === "dark" ? "☀ Light" : "☾ Dark";
}
setTheme(document.documentElement.dataset.theme);
toggle.onclick = () => {
  setTheme(
    document.documentElement.dataset.theme === "light" ? "dark" : "light",
  );
  try {
    localStorage.setItem("nc-theme", document.documentElement.dataset.theme);
  } catch {}
};
document.querySelectorAll(".copy").forEach(
  (b) =>
    (b.onclick = async () => {
      try {
        await navigator.clipboard.writeText(b.nextElementSibling.textContent);
        b.textContent = "Copied";
      } catch {
        const range = document.createRange();
        range.selectNodeContents(b.nextElementSibling);
        getSelection().removeAllRanges();
        getSelection().addRange(range);
        b.textContent = "Selected";
      }
      setTimeout(() => (b.textContent = "Copy"), 1800);
    }),
);
