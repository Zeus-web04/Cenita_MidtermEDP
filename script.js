const hamburger = document.getElementById("hamburger");
const sidebar = document.getElementById("sidebar");
const overlay = document.getElementById("overlay");
const parallaxBg = document.getElementById("parallaxBg");
const sidebarLinks = document.querySelectorAll(".sidebar a");
const videoSection = document.getElementById("video");

/* ===== SIDEBAR TOGGLE ===== */
hamburger.addEventListener("click", () => {
  sidebar.classList.toggle("open");
  overlay.classList.toggle("show");
});

overlay.addEventListener("click", closeSidebar);

function closeSidebar() {
  sidebar.classList.remove("open");
  overlay.classList.remove("show");
}

/* Close sidebar when clicking a link */
sidebarLinks.forEach(link => {
  link.addEventListener("click", closeSidebar);
});

/* ===== KEYBOARD EVENTS ===== */
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && sidebar.classList.contains("open")) {
    closeSidebar();
  }
});

/* ===== SCROLL EVENT – PARALLAX ===== */
if (parallaxBg) {
  window.addEventListener("scroll", () => {
    parallaxBg.style.transform = `translateY(${window.scrollY * 0.4}px)`;
  });
}

/* ===== INTERSECTION OBSERVER – YOUTUBE VIDEO ===== */
if (videoSection) {
  const observer = new IntersectionObserver(
    ([entry]) => {
      const iframe = document.getElementById("featuredVideo");
      if (!iframe) return;

      if (entry.isIntersecting) {
        iframe.src = iframe.src.includes("autoplay")
          ? iframe.src
          : iframe.src + "&autoplay=1";
      }
    },
    { threshold: 0.5 }
  );

  observer.observe(videoSection);
}
