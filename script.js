function toggleNav(){
  const el = document.getElementById("mobileNav");
  const visible = el.style.display === "block";
  el.style.display = visible ? "none" : "block";
}

document.getElementById("year").textContent = new Date().getFullYear();

// Close mobile nav when clicking outside
document.addEventListener("click", (e) => {
  const nav = document.getElementById("mobileNav");
  const toggle = document.querySelector(".nav__toggle");
  if (!nav || !toggle) return;
  if (nav.style.display !== "block") return;
  if (nav.contains(e.target) || toggle.contains(e.target)) return;
  nav.style.display = "none";
});