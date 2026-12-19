document.addEventListener("DOMContentLoaded", () => {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
  document.querySelectorAll("[data-event]").forEach((element) => {
    element.addEventListener("click", () => {
      if (typeof window.gtag === "function") {
        window.gtag("event", element.dataset.event, {
          event_category: "portfolio_interaction",
          link_url: element.href || undefined
        });
      }
    });
  });

  document.querySelectorAll("[data-carousel]").forEach((carousel) => {
    const slides = Array.from(carousel.querySelectorAll("[data-slide]"));
    const previous = carousel.querySelector("[data-prev]");
    const next = carousel.querySelector("[data-next]");
    const counter = carousel.querySelector("[data-counter]");
    const stage = carousel.querySelector("[data-carousel-stage]");

    if (slides.length < 2 || !previous || !next || !counter) return;

    let activeIndex = 0;

    const showSlide = (index) => {
      activeIndex = (index + slides.length) % slides.length;
      slides.forEach((slide, slideIndex) => {
        slide.hidden = slideIndex !== activeIndex;
      });
      counter.textContent = `${String(activeIndex + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`;
    };

    previous.addEventListener("click", () => showSlide(activeIndex - 1));
    next.addEventListener("click", () => showSlide(activeIndex + 1));

    if (stage) {
      let touchStartX = null;
      stage.addEventListener("pointerdown", (event) => {
        if (event.pointerType === "touch") touchStartX = event.clientX;
      });
      stage.addEventListener("pointerup", (event) => {
        if (touchStartX === null) return;
        const distance = event.clientX - touchStartX;
        if (Math.abs(distance) > 45) showSlide(activeIndex + (distance < 0 ? 1 : -1));
        touchStartX = null;
      });
      stage.addEventListener("pointercancel", () => { touchStartX = null; });
    }

    showSlide(0);
  });
});