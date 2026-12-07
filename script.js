
document.addEventListener("DOMContentLoaded", () => {

    // OPENING INTRO
    const intro = document.querySelector(".intro");

    if (intro) {
        setTimeout(() => {
            intro.classList.add("hide");
        }, 3000);
    }

    // SCROLL REVEAL
    const revealElements = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver((entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {
                entry.target.classList.add("show");
                observer.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.15
    });

    revealElements.forEach((element) => {
        observer.observe(element);
    });

});
