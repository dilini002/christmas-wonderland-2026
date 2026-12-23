
/* ==============================
   MOBILE NAVIGATION
============================== */

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-menu");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("active");

        const isOpen = navLinks.classList.contains("active");

        menuToggle.setAttribute("aria-expanded", isOpen);
    });

    // Close menu after clicking a navigation link
    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });
}

/* ==============================
   LIVE CHRISTMAS COUNTDOWN
============================== */

const christmasDate = new Date("December 25, 2026 00:00:00").getTime();

let countdownInterval;

function updateCountdown() {

    const now = new Date().getTime();
    const distance = christmasDate - now;

    const daysElement = document.getElementById("days");
    const hoursElement = document.getElementById("hours");
    const minutesElement = document.getElementById("minutes");
    const secondsElement = document.getElementById("seconds");
    const messageElement = document.getElementById("countdown-message");

    if (!daysElement || !hoursElement || !minutesElement || !secondsElement) {
        return;
    }

    if (distance <= 0) {

        daysElement.textContent = "00";
        hoursElement.textContent = "00";
        minutesElement.textContent = "00";
        secondsElement.textContent = "00";

        if (messageElement) {
            messageElement.textContent =
                "Merry Christmas 2026! May your day be filled with love and happiness!";
        }

        clearInterval(countdownInterval);
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((distance / (1000 * 60)) % 60);
    const seconds = Math.floor((distance / 1000) % 60);

    daysElement.textContent = String(days).padStart(2, "0");
    hoursElement.textContent = String(hours).padStart(2, "0");
    minutesElement.textContent = String(minutes).padStart(2, "0");
    secondsElement.textContent = String(seconds).padStart(2, "0");
}

updateCountdown();

countdownInterval = setInterval(updateCountdown, 1000);


/* ==============================
   RANDOM CHRISTMAS WISHES
============================== */

const christmasWishes = [
    "May your Christmas be filled with love, laughter, and endless happiness!",
    "Wishing you peace, joy, and beautiful memories this Christmas!",
    "May the magic of Christmas bring warmth and happiness to your home!",
    "May your heart shine brighter than the Christmas lights!",
    "Wishing you a wonderful Christmas filled with love and kindness!",
    "May this Christmas bring new hopes and beautiful beginnings!",
    "May your days be merry, bright, and full of special moments!",
    "Sending you warm wishes for a joyful and peaceful Christmas!",
    "May the spirit of Christmas fill your life with kindness and blessings!",
    "Wishing you love, happiness, and success in the coming New Year!"
];

const wishDisplay = document.getElementById("wish-display");
const newWishButton = document.getElementById("new-wish");

let previousWishIndex = -1;

function showRandomWish() {

    if (!wishDisplay) return;

    let randomIndex;

    do {
        randomIndex = Math.floor(Math.random() * christmasWishes.length);
    } while (
        christmasWishes.length > 1 &&
        randomIndex === previousWishIndex
    );

    previousWishIndex = randomIndex;

    wishDisplay.textContent = christmasWishes[randomIndex];
}

if (newWishButton) {
    newWishButton.addEventListener("click", showRandomWish);
}

// Display a Christmas wish when the page loads
showRandomWish();


/* ==============================
   SHARE CHRISTMAS WISH
============================== */

const shareWishButton = document.getElementById("share-wish");

if (shareWishButton) {

    shareWishButton.addEventListener("click", async () => {

        const currentWish = wishDisplay
            ? wishDisplay.textContent.trim()
            : "";

        if (!currentWish) return;

        const shareData = {
            title: "Christmas Wish 2026",
            text: currentWish
        };

        try {

            if (navigator.share) {

                await navigator.share(shareData);

            } else if (navigator.clipboard && window.isSecureContext) {

                await navigator.clipboard.writeText(currentWish);

                alert("Christmas wish copied successfully!");

            } else {

                // Fallback for browsers without Web Share API
                const textArea = document.createElement("textarea");

                textArea.value = currentWish;
                textArea.style.position = "fixed";
                textArea.style.opacity = "0";

                document.body.appendChild(textArea);

                textArea.select();
                document.execCommand("copy");

                textArea.remove();

                alert("Christmas wish copied successfully!");
            }

        } catch (error) {

            if (error.name !== "AbortError") {
                alert("Unable to share the wish. Please try again.");
            }

        }

    });

}

/* ==============================
   GALLERY LIGHTBOX
============================== */

const galleryButtons = document.querySelectorAll(".gallery-view");
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightbox-image");
const lightboxClose = document.getElementById("lightbox-close");

function openLightbox(imageSource, imageAlt) {

    if (!lightbox || !lightboxImage) return;

    lightboxImage.src = imageSource;
    lightboxImage.alt = imageAlt;

    lightbox.classList.add("active");
    document.body.style.overflow = "hidden";
}

function closeLightbox() {

    if (!lightbox) return;

    lightbox.classList.remove("active");
    document.body.style.overflow = "";
}

galleryButtons.forEach(button => {

    button.addEventListener("click", () => {

        const galleryItem = button.closest(".gallery-item");
        const image = galleryItem?.querySelector("img");

        if (image) {
            openLightbox(image.src, image.alt);
        }

    });

});

// Close using the close button
if (lightboxClose) {
    lightboxClose.addEventListener("click", closeLightbox);
}

// Close when clicking outside the image
if (lightbox) {

    lightbox.addEventListener("click", event => {

        if (event.target === lightbox) {
            closeLightbox();
        }

    });

}

// Close using the Escape key
document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
        closeLightbox();
    }

});

/* ==============================
   CHRISTMAS SNOWFALL ANIMATION
============================== */

const snowContainer = document.querySelector(".snow-container");

if (snowContainer) {

    const snowflakeCount = 70;

    for (let i = 0; i < snowflakeCount; i++) {

        const snowflake = document.createElement("span");

        snowflake.classList.add("snowflake");
        snowflake.textContent = "❄";

        const size = Math.random() * 12 + 8;
        const duration = Math.random() * 8 + 7;
        const delay = Math.random() * 10;

        snowflake.style.left = Math.random() * 100 + "%";
        snowflake.style.fontSize = size + "px";
        snowflake.style.animationDuration = duration + "s";
        snowflake.style.animationDelay = delay + "s";
        snowflake.style.opacity = Math.random() * 0.6 + 0.3;

        snowContainer.appendChild(snowflake);
    }
}

/* ==============================
   BACK TO TOP & SCROLL EFFECTS
============================== */

const backToTopButton = document.getElementById("back-to-top");
const header = document.querySelector(".header");

// Show or hide Back-to-Top button
window.addEventListener("scroll", () => {

    if (backToTopButton) {

        if (window.scrollY > 400) {
            backToTopButton.classList.add("show");
        } else {
            backToTopButton.classList.remove("show");
        }

    }

    // Add scroll effect to header
    if (header) {
        header.classList.toggle("scrolled", window.scrollY > 50);
    }

});

// Scroll to top when button is clicked
if (backToTopButton) {

    backToTopButton.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}
