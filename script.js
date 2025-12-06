document.addEventListener("DOMContentLoaded", () => {
  /* Navbar toggle (mobile) */
  const navToggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("main-nav");

  if (navToggle && nav) {
    navToggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("is-open");
      navToggle.classList.toggle("is-open", isOpen);
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });


  }

  /* Gallery modal */
  const galleryItems = document.querySelectorAll(".gallery-item");
  const modal = document.getElementById("image-modal");
  const modalImage = document.getElementById("modal-image");
  const closeButtons = document.querySelectorAll("[data-close-modal]");

  if (galleryItems.length && modal && modalImage) {
    galleryItems.forEach((item) => {
      item.addEventListener("click", () => {
        const src = item.getAttribute("data-image");
        if (src) {
          modalImage.src = src;
        }
        modal.setAttribute("aria-hidden", "false");
      });
    });

    closeButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        modal.setAttribute("aria-hidden", "true");
        modalImage.src = "";
      });
    });

    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        modal.setAttribute("aria-hidden", "true");
        modalImage.src = "";
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        modal.setAttribute("aria-hidden", "true");
        modalImage.src = "";
      }
    });
  }

  /* Tahun di footer */
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
});
