// December 23 — The Unfinished Anniversary

document.addEventListener("DOMContentLoaded", () => {

  // Let the visitor enter the story from its opening note.
  const welcomeScreen = document.getElementById("welcome-screen");
  const enterStory = document.getElementById("enter-story");
  document.body.classList.add("welcome-open");

  if (welcomeScreen && enterStory) {
    enterStory.addEventListener("click", () => {
      welcomeScreen.classList.add("is-hidden");
      document.body.classList.remove("welcome-open");
      window.setTimeout(() => welcomeScreen.remove(), 750);
    });
  }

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

});
