//  Manual data update remove this in next development 
async function loadTryHackMeStats() {
  const section = document.querySelector("#tryhackme");

  if (!section) return;

  try {
    const response = await fetch("./data/tryhackme.json", {
      cache: "no-store"
    });

    if (!response.ok) {
      throw new Error("Unable to fetch statistics");
    }

    const stats = await response.json();

    const animateNumber = (element, target, prefix = "", suffix = "") => {
      const duration = 1200;
      const startTime = performance.now();

      function update(currentTime) {
        const progress = Math.min(
          (currentTime - startTime) / duration, 1
        );

        // Ease out animation
        const eased = 1 - Math.pow(1 - progress, 4);
        const current = Math.round(target * eased);

        element.textContent = `${prefix}${current}${suffix}`;

        if (progress < 1) {
          requestAnimationFrame(update);
        }
      }

      requestAnimationFrame(update);
    };

    const observer = new IntersectionObserver((entries) => {
      if (!entries[0].isIntersecting) return;

      section.querySelectorAll("[data-stat]").forEach(element => {
        const key = element.dataset.stat;
        const value = Number(stats[key]);

        if (Number.isFinite(value)) {
          animateNumber(
            element,
            value,
            element.dataset.prefix || "",
            element.dataset.suffix || ""
          );
        }
      });

      observer.disconnect();
    }, { threshold: 0.3 });

    observer.observe(section);

    section.querySelector(".thm-league").textContent =
      stats.league || "—";

    section.querySelector(".thm-updated").textContent =
      `Last updated: ${stats.updatedAt || "Unknown"}`;

  } catch (error) {
    console.error("TryHackMe stats:", error);

    section.querySelector(".thm-updated").textContent =
      "Statistics currently unavailable";
  }
}

document.addEventListener("DOMContentLoaded", loadTryHackMeStats);
