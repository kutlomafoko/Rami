
/* =========================================
   RAMI'S ARTISTRY - MAIN JAVASCRIPT
========================================= */

document.addEventListener("DOMContentLoaded", () => {


    /* =====================================
       MOBILE NAVIGATION
    ===================================== */

    const menuToggle = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", () => {

            const isOpen = navLinks.classList.toggle("open");

            menuToggle.setAttribute("aria-expanded", String(isOpen));

            menuToggle.textContent = isOpen ? "×" : "☰";

        });

        navLinks.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {

                navLinks.classList.remove("open");

                menuToggle.setAttribute("aria-expanded", "false");

                menuToggle.textContent = "☰";

            });

        });

    }


    /* =====================================
       COPYRIGHT YEAR
    ===================================== */

    document.querySelectorAll("[data-year]").forEach(element => {

        element.textContent = new Date().getFullYear();

    });


    /* =====================================
       WHATSAPP BOOKING
    ===================================== */

    const bookingForm = document.getElementById("bookingForm");

    if (bookingForm) {

        bookingForm.addEventListener("submit", event => {

            event.preventDefault();

            const businessWhatsApp = "+267 76 883 879";

            const name = document.getElementById("name").value.trim();
            const phone = document.getElementById("phone").value.trim();
            const service = document.getElementById("service").value;
            const date = document.getElementById("date").value;
            const message = document.getElementById("message").value.trim();

            const whatsappMessage =
`💜 RAMI'S ARTISTRY - NEW BOOKING 💜

Hello! I would like to book an appointment.

👤 Name: ${name}
📞 Phone: ${phone}
💅 Service: ${service}
📅 Preferred date: ${date}

✨ Additional details:
${message || "No additional details."}

Thank you!`;

            const whatsappURL =
                "https://wa.me/" + businessWhatsApp +
                "?text=" + encodeURIComponent(whatsappMessage);

            window.open(whatsappURL, "_blank");

        });

    }


    /* =====================================
       BOOKING DATE - PREVENT PAST DATES
    ===================================== */

    const dateInput = document.querySelector("#date");

    if (dateInput) {

        const today = new Date();

        const localDate = new Date(
            today.getTime() - today.getTimezoneOffset() * 60000
        ).toISOString().split("T")[0];

        dateInput.min = localDate;

    }


    /* =====================================
       GALLERY FILTERS
       Supports old and redesigned gallery
    ===================================== */

    const filterButtons = document.querySelectorAll(".filter-btn");

    const galleryCards = document.querySelectorAll(".gallery-card");

    const thumbnailCards = document.querySelectorAll(".thumbnail-card");


    /* OLD GALLERY FILTER */

    filterButtons.forEach(button => {

        button.addEventListener("click", event => {

            filterButtons.forEach(item => {

                item.classList.remove("active");

            });

            button.classList.add("active");

            const filter = button.dataset.filter;

            // Old gallery cards

            galleryCards.forEach(card => {

                card.hidden =
                    filter !== "all" &&
                    card.dataset.category !== filter;

            });


            // Water ripple

            const rectangle = button.getBoundingClientRect();

            button.style.setProperty(
                "--ripple-x",
                (event.clientX - rectangle.left) + "px"
            );

            button.style.setProperty(
                "--ripple-y",
                (event.clientY - rectangle.top) + "px"
            );

            button.classList.remove("ripple-active");

            void button.offsetWidth;

            button.classList.add("ripple-active");

            setTimeout(() => {

                button.classList.remove("ripple-active");

            }, 900);


            // New gallery

            if (thumbnailCards.length) {

                filterNewGallery(filter);

            }

        });

    });


    /* =====================================
       REDESIGNED GALLERY
    ===================================== */

    const featuredImage = document.getElementById("featuredImage");

    const featuredTitle = document.getElementById("featuredTitle");

    const featuredDescription = document.getElementById("featuredDescription");

    const imageCounter = document.getElementById("imageCounter");

    const previousButton = document.querySelector(".previous-design");

    const nextButton = document.querySelector(".next-design");


    let currentCategory = "all";

    let currentDesign = 0;


    function getVisibleDesigns() {

        return Array.from(thumbnailCards).filter(card => {

            return currentCategory === "all" ||
                card.dataset.category === currentCategory;

        });

    }


    function showDesign(card) {

        if (!card || !featuredImage) return;

        const visibleDesigns = getVisibleDesigns();

        currentDesign = visibleDesigns.indexOf(card);

        if (currentDesign < 0) return;


        thumbnailCards.forEach(item => {

            item.classList.remove("selected");

        });

        card.classList.add("selected");


        featuredImage.classList.add("changing");

        featuredImage.src = card.dataset.image;

        featuredImage.alt = card.dataset.title + " nail design";


        featuredImage.onload = () => {

            featuredImage.classList.remove("changing");

        };

        featuredImage.onerror = () => {

            featuredImage.classList.remove("changing");

        };


        if (featuredTitle) {

            featuredTitle.textContent = card.dataset.title;

        }

        if (featuredDescription) {

            featuredDescription.textContent = card.dataset.description;

        }

        if (imageCounter) {

            imageCounter.textContent =
                String(currentDesign + 1).padStart(2, "0") +
                " / " +
                String(visibleDesigns.length).padStart(2, "0");

        }

    }


    function filterNewGallery(category) {

        currentCategory = category;

        let firstVisibleCard = null;

        thumbnailCards.forEach(card => {

            const matches =
                category === "all" ||
                card.dataset.category === category;

            card.classList.toggle("hidden", !matches);

            if (matches && !firstVisibleCard) {

                firstVisibleCard = card;

            }

        });

        if (firstVisibleCard) {

            showDesign(firstVisibleCard);

        }

    }


    thumbnailCards.forEach(card => {

        card.addEventListener("click", () => {

            showDesign(card);

        });

    });


    function moveDesign(direction) {

        const visibleDesigns = getVisibleDesigns();

        if (!visibleDesigns.length) return;

        currentDesign += direction;

        if (currentDesign >= visibleDesigns.length) {

            currentDesign = 0;

        }

        if (currentDesign < 0) {

            currentDesign = visibleDesigns.length - 1;

        }

        showDesign(visibleDesigns[currentDesign]);

    }


    if (previousButton) {

        previousButton.addEventListener("click", () => {

            moveDesign(-1);

        });

    }


    if (nextButton) {

        nextButton.addEventListener("click", () => {

            moveDesign(1);

        });

    }


    if (thumbnailCards.length && featuredImage) {

        filterNewGallery("all");

    }

});

    


/* =========================================
   SERVICES PAGE - WATER RIPPLE INTERACTION
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const serviceCards = document.querySelectorAll(
        ".liquid-service-card"
    );

    serviceCards.forEach(card => {

        card.addEventListener("click", event => {

            // Find where the user touched the card
            const rect = card.getBoundingClientRect();

            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;

            card.style.setProperty("--ripple-x", x + "px");
            card.style.setProperty("--ripple-y", y + "px");

            // Restart the ripple animation
            card.classList.remove("ripple-active");
            void card.offsetWidth;
            card.classList.add("ripple-active");

            // Highlight the selected service
            serviceCards.forEach(item => {
                item.classList.remove("selected");
            });

            card.classList.add("selected");

        });

    });

});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js")
      .then(() => {
        console.log("Rami's Artistry app is ready!");
      })
      .catch(error => {
        console.error("App registration failed:", error);
      });
  });
}

