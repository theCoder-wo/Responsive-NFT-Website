/*
 * Header Functionality.
 */

const header = document.querySelector("[data-header]");
const navbar = document.querySelector("[data-navbar]");
const navToggler = document.querySelector("[data-nav-toggler]");

// Navbar Functionality
navToggler.addEventListener("click", function () {
  navbar.classList.toggle("active");
  this.classList.toggle("active");
});

// Header animation Functionality
window.addEventListener("scroll", function () {
  header.classList.toggle("active", this.scrollY > 100);
});

/*
 * Simple Slider
 */

document.querySelectorAll("[data-slider]").forEach((slider) => {
  const container = slider.querySelector("[data-slider-container]");
  const prevBtn = slider.querySelector("[data-slider-prev]");
  const nextBtn = slider.querySelector("[data-slider-next]");

  const visibleItems =
    +getComputedStyle(slider).getPropertyValue("--slider-item");
  const totalItems = container.children.length - visibleItems;
  let pos = 0;

  const move = () => {
    container.style.transform = `translateX(-${container.children[pos].offsetLeft}px)`;
  };

  const next = () => {
    pos = pos >= totalItems ? 0 : pos + 1;
    move();
  };

  const prev = () => {
    pos = pos <= 0 ? totalItems : pos - 1;
    move();
  };

  if (totalItems <= 0) {
    prevBtn.disabled = nextBtn.disabled = true;
    return;
  }

  // Buttons
  nextBtn.addEventListener("click", next);
  prevBtn.addEventListener("click", prev);

  // Auto Slide
  let interval = setInterval(next, 3000);
  slider.addEventListener("mouseover", () => clearInterval(interval));
  slider.addEventListener(
    "mouseout",
    () => (interval = setInterval(next, 3000))
  );

  // Responsive
  window.addEventListener("resize", move);
});

/*
 * QNA Functionality:
 */
const accordions = document.querySelectorAll("[data-accordion]");

accordions.forEach((accordion) => {
  const button = accordion.querySelector("[data-accordion-btn]");

  button.addEventListener("click", () => {
    // If this accordion is already active
    const isActive = accordion.classList.contains("active");

    // Close all accordions
    accordions.forEach((acco) => acco.classList.remove("active"));

    // Reopen only the clicked one (if it wasn’t already active)

    if (!isActive) accordion.classList.add("active");
  });
});

/*
 * Back To Top Functionality:
 */

const backToTopBtn = document.querySelector("[data-back-top-btn]");

window.addEventListener("scroll", function () {
  backToTopBtn.classList.toggle("active", this.scrollY > 100);
});

const backToTop = () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
};

backToTopBtn.addEventListener("click", backToTop);
