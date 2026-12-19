// December 23 — The Unfinished Anniversary

document.addEventListener("DOMContentLoaded", () => {

  // Reveal sections as they enter the screen.
  const revealItems = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            currentObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12
      }
    );

    revealItems.forEach((item) => observer.observe(item));

  } else {
    revealItems.forEach((item) => {
      item.classList.add("visible");
    });
  }


  // Smooth scrolling for links within the page.
  document.querySelectorAll('a[href^="#"]').forEach((link) => {

    link.addEventListener("click", (event) => {

      const target = document.querySelector(
        link.getAttribute("href")
      );

      if (target) {
        event.preventDefault();

        target.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }

    });

  });


  // Keep only one memory video playing at a time.
  const videos = document.querySelectorAll(".video-grid video");

  videos.forEach((video) => {

    video.addEventListener("play", () => {

      videos.forEach((other) => {

        if (other !== video) {
          other.pause();
        }

      });

    });

  });


  // Unlock the story with the date the relationship began.
  const gate = document.getElementById("memory-gate");
  const memoryForm = document.getElementById("memory-form");
  const memoryInput = document.getElementById("memory-code");
  const gateError = document.getElementById("gate-error");

  if (gate && memoryForm && memoryInput) {
    document.body.classList.add("gate-locked");

    memoryForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const answer = memoryInput.value.trim().replace(/\s/g, "");

      if (answer === "07/23" || answer === "0723") {
        gateError.textContent = "";
        gate.classList.add("is-unlocked");
        document.body.classList.remove("gate-locked");
        window.setTimeout(() => gate.remove(), 750);
      } else {
        gateError.textContent = "Not quite. Think of the day our story began. ♡";
        memoryInput.value = "";
        memoryInput.focus();
      }
    });
  }

});
