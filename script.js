// Shared navigation, gallery filters and booking form demo
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-links');

  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(isOpen));
      toggle.textContent = isOpen ? '×' : '☰';
    });
  }

  document.querySelectorAll('[data-year]').forEach(el => {
    el.textContent = new Date().getFullYear();
  });

  const filterButtons = document.querySelectorAll('.filter-btn');
  const galleryCards = document.querySelectorAll('.gallery-card');

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      filterButtons.forEach(item =>
        item.classList.remove('active')
      );

      button.classList.add('active');

      const filter = button.dataset.filter;

      galleryCards.forEach(card => {
        card.hidden =
          filter !== 'all' &&
          card.dataset.category !== filter;
      });
    });
  });

  const dateInput = document.querySelector('#date');

  if (dateInput) {
    const today = new Date();
    const localDate = new Date(
      today.getTime() - today.getTimezoneOffset() * 60000
    ).toISOString().split('T')[0];

    dateInput.min = localDate;
  }

  const bookingForm = document.querySelector('#bookingForm');

  if (bookingForm) {
    bookingForm.addEventListener('submit', event => {
      event.preventDefault();

      const notice = document.querySelector('#formNotice');

      notice.textContent =
        'Your details are ready! This is a demo only — connect a form service to actually receive appointment requests.';

      notice.classList.add('success');
      bookingForm.reset();
    });
  }
});

// RAMI'S ARTISTRY - WHATSAPP BOOKINGS

const bookingForm = document.getElementById("bookingForm");

if (bookingForm) {

    bookingForm.addEventListener("submit", function(event) {

        event.preventDefault();

        // CHANGE THIS TO YOUR WHATSAPP NUMBER
        // Include your country code, without + or spaces.
        const businessWhatsApp = "26776301910";

        const name = document.getElementById("name").value;
        const phone = document.getElementById("phone").value;
        const service = document.getElementById("service").value;
        const date = document.getElementById("date").value;
        const message = document.getElementById("message").value;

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
   RAMI'S ARTISTRY - WEBSITE JAVASCRIPT
===================================== */


/* MOBILE MENU */

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("open");

        menuToggle.setAttribute("aria-expanded", isOpen);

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


/* AUTOMATIC COPYRIGHT YEAR */

document.querySelectorAll("[data-year]").forEach(element => {

    element.textContent = new Date().getFullYear();

});


/* =====================================
   GALLERY FILTERS AND WATER RIPPLE
===================================== */

const filterButtons = document.querySelectorAll(".filter-btn");

const thumbnailCards = document.querySelectorAll(".thumbnail-card");

const featuredImage = document.getElementById("featuredImage");

const featuredTitle = document.getElementById("featuredTitle");

const featuredDescription = document.getElementById("featuredDescription");

const imageCounter = document.getElementById("imageCounter");

const previousButton = document.querySelector(".previous-design");

const nextButton = document.querySelector(".next-design");


let currentCategory = "all";

let currentDesign = 0;


/* GET VISIBLE DESIGNS */

function getVisibleDesigns() {

    return Array.from(thumbnailCards).filter(card => {

        return currentCategory === "all" ||
               card.dataset.category === currentCategory;

    });

}


/* UPDATE FEATURED DESIGN */

function showDesign(card) {

    if (!card || !featuredImage) return;

    const visibleDesigns = getVisibleDesigns();

    currentDesign = visibleDesigns.indexOf(card);

    if (currentDesign < 0) return;


    // Highlight selected thumbnail

    thumbnailCards.forEach(item => {

        item.classList.remove("selected");

    });

    card.classList.add("selected");


    // Change featured image

    featuredImage.classList.add("changing");

    const newImage = card.dataset.image;

    featuredImage.src = newImage;

    featuredImage.alt = card.dataset.title + " nail design";


    featuredImage.onload = () => {

        featuredImage.classList.remove("changing");

    };

    featuredImage.onerror = () => {

        featuredImage.classList.remove("changing");

    };


    // Change design information

    featuredTitle.textContent = card.dataset.title;

    featuredDescription.textContent = card.dataset.description;


    // Update image number

    imageCounter.textContent =
        String(currentDesign + 1).padStart(2, "0") +
        " / " +
        String(visibleDesigns.length).padStart(2, "0");

}


/* FILTER DESIGNS */

function filterGallery(category) {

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


    // Automatically show the first design in the selected category

    if (firstVisibleCard) {

        showDesign(firstVisibleCard);

    }

}


/* WATER RIPPLE BUTTON EFFECT */

filterButtons.forEach(button => {

    button.addEventListener("click", event => {

        const rectangle = button.getBoundingClientRect();

        const x = event.clientX - rectangle.left;

        const y = event.clientY - rectangle.top;


        button.style.setProperty("--ripple-x", x + "px");

        button.style.setProperty("--ripple-y", y + "px");


        // Restart ripple animation

        button.classList.remove("ripple-active");

        void button.offsetWidth;

        button.classList.add("ripple-active");


        // Change active category

        filterButtons.forEach(item => {

            item.classList.remove("active");

            item.setAttribute("aria-pressed", "false");

        });

        button.classList.add("active");

        button.setAttribute("aria-pressed", "true");


        // Filter gallery

        filterGallery(button.dataset.filter);


        setTimeout(() => {

            button.classList.remove("ripple-active");

        }, 900);

    });

});


/* =====================================
   CLICK THUMBNAILS TO VIEW DESIGNS
===================================== */

thumbnailCards.forEach(card => {

    card.addEventListener("click", () => {

        showDesign(card);

    });

});


/* =====================================
   PREVIOUS AND NEXT DESIGN BUTTONS
===================================== */

function moveDesign(direction) {

    const visibleDesigns = getVisibleDesigns();

    if (!visibleDesigns.length) return;

    currentDesign += direction;

    // Loop back to the beginning or end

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


/* INITIAL GALLERY */

if (thumbnailCards.length && featuredImage) {

    filterGallery("all");

}

