const clock = document.getElementById("clock");

function updateClock() {
    const now = new Date();

    clock.textContent = now.toLocaleTimeString("en-MY", {
        timeZone: "Asia/Kuala_Lumpur",
        hour12: false
    });
}

if (clock) {
    updateClock();
    setInterval(updateClock, 1000);
}

const form = document.getElementById("contact-form");

if (form) {
    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const subject = document.getElementById("subject").value;
        const message = document.getElementById("message").value;
        const body = "Name: " + name + "\nEmail: " + email + "\n\n" + message;
        const draft = "mailto:2024276484@student.uitm.edu.my?subject=" +
            encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);

        document.getElementById("form-status").textContent =
            "Your email application should open. Please send the draft there.";

        window.location.href = draft;
    });
}

if ("IntersectionObserver" in window &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const revealItems = document.querySelectorAll(
        ".section-heading, .tile, .timeline-item, .panel, .gallery .photo, .audio-panel, .album"
    );

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("reveal-visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.08 });

    revealItems.forEach(function (item) {
        // Do not hide content that is already visible on page load.
        if (item.getBoundingClientRect().top > window.innerHeight) {
            item.classList.add("reveal-pending");
            observer.observe(item);
        }
    });
}

const progressBar = document.getElementById("scroll-progress");

function updateProgress() {
    const total = document.documentElement.scrollHeight - window.innerHeight;
    const progress = total > 0 ? window.scrollY / total : 0;
    progressBar.style.transform = "scaleX(" + Math.max(0, Math.min(1, progress)) + ")";
}

if (progressBar) {
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    window.addEventListener("load", updateProgress);
    updateProgress();
}


const albumImage = document.getElementById("album-image");

if (albumImage) {

    const photos = [
        {
            file: "campus.jpg",
            title: "Campus life",
            alt: "My campus life",
            description: "My learning journey and memories at university."
        },
        {
            file: "family.jpg",
            title: "Family moments",
            alt: "My family",
            description: "Special moments with my family."
        },
        {
            file: "internship.jpg",
            title: "Industrial training",
            alt: "My internship",
            description: "Experiences from my industrial training."
        },
        {
            file: "interests.jpg",
            title: "Life and interests",
            alt: "My hobbies",
            description: "The activities I enjoy outside my studies."
        }
    ];

    let currentPhoto = 0;


    function showPhoto() {

        const photo = photos[currentPhoto];
        const path = "assets/images/" + photo.file;

        albumImage.src = path;
        albumImage.alt = photo.alt;

        document.getElementById("album-link").href = path;

        document.getElementById("album-caption").textContent =
            photo.title;

        document.getElementById("album-description").textContent =
            photo.description;

        document.getElementById("album-count").textContent =
            String(currentPhoto + 1).padStart(2, "0") +
            " / " +
            String(photos.length).padStart(2, "0");

        // Restart the image animation

        albumImage.classList.remove("album-image-enter");
        void albumImage.offsetWidth;
        albumImage.classList.add("album-image-enter");
    }


    document.getElementById("album-prev").addEventListener("click", function () {

        currentPhoto =
            (currentPhoto - 1 + photos.length) % photos.length;

        showPhoto();
    });


    document.getElementById("album-next").addEventListener("click", function () {

        currentPhoto =
            (currentPhoto + 1) % photos.length;

        showPhoto();
    });

    showPhoto();
}
