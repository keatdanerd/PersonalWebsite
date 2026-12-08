// keatonraney.com
// Email links are assembled in the browser so scrapers don't see a plain address.
document.querySelectorAll("[data-email]").forEach(function (el) {
  var parts = el.getAttribute("data-email").split("|");
  var addr = parts[0] + "@" + parts[1];
  if (el.hasAttribute("data-email-show")) el.textContent = addr;
  el.setAttribute("href", "mailto:" + addr);
});

// Respect reduced-motion for the hero video too.
if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.querySelectorAll("video[autoplay]").forEach(function (v) { v.removeAttribute("autoplay"); v.pause(); });
}
