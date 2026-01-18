// Mobile menu toggle
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn?.addEventListener("click", () => {
  const isOpen = navLinks.style.display === "flex";
  navLinks.style.display = isOpen ? "none" : "flex";
  menuBtn.setAttribute("aria-expanded", String(!isOpen));
});

navLinks?.querySelectorAll("a").forEach(a => {
  a.addEventListener("click", () => {
    if (window.innerWidth <= 720) {
      navLinks.style.display = "none";
      menuBtn.setAttribute("aria-expanded", "false");
    }
  });
});

// Active menu highlight
const currentPage = location.pathname.split("/").pop() || "index.html";
document.querySelectorAll(".nav-links a").forEach(link => {
  const linkPage = link.getAttribute("href");
  if (linkPage === currentPage) link.classList.add("active");
});

// Footer year
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Toast (for forms)
const toast = document.getElementById("toast");
function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2600);
}

// Form validation (if exists on the page)
const form = document.getElementById("contactForm");
form?.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!form.checkValidity()) {
    showToast("กรุณากรอกข้อมูลให้ครบถ้วนและถูกต้อง");
    form.reportValidity();
    return;
  }
  showToast("ส่งข้อความเรียบร้อย ทีมงานจะติดต่อกลับโดยเร็ว");
  form.reset();
});

// Handle resize
window.addEventListener("resize", () => {
  if (!navLinks || !menuBtn) return;
  if (window.innerWidth > 720) {
    navLinks.style.display = "flex";
    menuBtn.setAttribute("aria-expanded", "false");
  } else {
    navLinks.style.display = "none";
    menuBtn.setAttribute("aria-expanded", "false");
  }
});
