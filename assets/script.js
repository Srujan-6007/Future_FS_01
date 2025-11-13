// Smooth Page Transitions

document.addEventListener("DOMContentLoaded", () => {
  const body = document.querySelector("body");

  // Fade in when page loads
  body.classList.add("fade-in");

  // Intercept link clicks for fade-out transition
  document.querySelectorAll("a").forEach(link => {
    const href = link.getAttribute("href");

    // Skip external links and anchors
    if (!href || href.startsWith("#") || href.startsWith("mailto") || href.startsWith("tel")) return;

    link.addEventListener("click", e => {
      e.preventDefault();
      body.classList.remove("fade-in");
      body.classList.add("fade-out");

      setTimeout(() => {
        window.location.href = href;
      }, 400); // matches fade duration
    });
  });
});
