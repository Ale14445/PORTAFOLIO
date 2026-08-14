/* ==================================================
   MENÚ RESPONSIVE
================================================== */

const menuToggle =
    document.querySelector(".menu-toggle");

const navLinks =
    document.querySelector(".nav-links");


menuToggle.addEventListener(
    "click",
    () => {

        const isOpen =
            navLinks.classList.toggle("open");


        menuToggle.setAttribute(
            "aria-expanded",
            isOpen
        );

    }
);


/* ==================================================
   CERRAR MENÚ AL HACER CLICK
================================================== */

document
    .querySelectorAll(".nav-links a")
    .forEach(link => {

        link.addEventListener(
            "click",
            () => {

                navLinks.classList.remove(
                    "open"
                );


                menuToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );

            }
        );

    });


/* ==================================================
   EFECTO DE APARICIÓN AL HACER SCROLL
================================================== */

const animatedElements =
    document.querySelectorAll(
        ".area-card, .project, .education-card, .timeline-item"
    );


const observer =
    new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        "visible"
                    );

                    observer.unobserve(
                        entry.target
                    );

                }

            });

        },
        {
            threshold: 0.12
        }
    );


animatedElements.forEach(
    element => {

        element.classList.add(
            "animate-on-scroll"
        );

        observer.observe(
            element
        );

    }
);


/* ==================================================
   EFECTO SUAVE DEL HERO
================================================== */

window.addEventListener(
    "scroll",
    () => {

        const visual =
            document.querySelector(
                ".data-visual"
            );


        if (!visual) return;


        const scroll =
            window.scrollY;


        if (scroll < 600) {

            visual.style.transform =
                `translateY(${scroll * 0.04}px)`;

        }

    }
);