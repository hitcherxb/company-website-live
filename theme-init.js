// Applies the saved theme before the first paint. Kept as a file so no inline script is needed.
(function () {
  var root = document.documentElement, theme;
  try { theme = localStorage.getItem("theme"); } catch (e) {}
  if (theme !== "light" && theme !== "dark") theme = root.getAttribute("data-default-theme");
  if (theme === "light") root.classList.add("light");
})();
