
/* =========================================
   IDENTITY MARQUEE
   Performance optimisation
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const marquee = document.querySelector(".identity-marquee");

    if (!marquee) return;

    // Pause animation when the section leaves viewport
    const observer = new IntersectionObserver(
        (entries) => {

            entries.forEach((entry) => {

                marquee.classList.toggle(
                    "marquee-offscreen",
                    !entry.isIntersecting
                );

            });

        },
        {
            threshold: 0
        }
    );

    observer.observe(marquee);

});
