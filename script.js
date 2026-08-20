
// Remove dark mode attributes and force light theme
document.documentElement.removeAttribute("data-theme");
localStorage.removeItem("mindmate_theme");

// Remove theme button if it exists on the page
const themeBtn = document.getElementById("themeToggle");
if (themeBtn) {
  themeBtn.style.display = "none";
}