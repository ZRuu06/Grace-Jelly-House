// ===================================== // Grace Jelly House - main.js
// =====================================

document.addEventListener("DOMContentLoaded", () => {

    // ---------- Image Slider ----------
    const image = document.getElementById("sliderImage");
    const prevBtn = document.getElementById("prevBtn");
    const nextBtn = document.getElementById("nextBtn");

    if (image) {

        const images = [
            "Img/kuromi01.jpeg",
            "Img/labubu1.jpeg",
            "Img/mahjong01.jpeg",
            "Img/huat01.jpeg",
            "Img/babyshark01.jpeg",
            "Img/elsa01.jpeg"
        ];

        let currentIndex = 0;
        let slider;

        function showImage(index) {
            image.classList.add("fade");

            setTimeout(() => {
                image.src = images[index];
                image.classList.remove("fade");
            }, 300);
        }

        function nextImage() {
            currentIndex = (currentIndex + 1) % images.length;
            showImage(currentIndex);
        }

        function previousImage() {
            currentIndex = (currentIndex - 1 + images.length) % images.length;
            showImage(currentIndex);
        }

        function startSlider() {
            slider = setInterval(nextImage, 3000);
        }

        function restartSlider() {
            clearInterval(slider);
            startSlider();
        }

        nextBtn?.addEventListener("click", () => {
            nextImage();
            restartSlider();
        });

        prevBtn?.addEventListener("click", () => {
            previousImage();
            restartSlider();
        });

        startSlider();
    }

    // ---------- Order Button ----------
    const orderBtn = document.getElementById("orderBtn");

    if (orderBtn) {
        orderBtn.addEventListener("click", () => {
            alert("Thank you for choosing Grace Jelly House! We will redirect you to WhatsApp.");
        });
    }

    // ---------- Smooth Scroll ----------
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener("click", function (e) {
            const target = document.querySelector(this.getAttribute("href"));

            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: "smooth"
                });
            }
        });
    });

    // Dark / Light button
    const themeBtn = document.getElementById("themeBtn");

if (themeBtn) {

    themeBtn.addEventListener("click", () => {

        document.body.classList.toggle("light-mode");

        if (document.body.classList.contains("light-mode")) {

            themeBtn.textContent = "☀️";

        } else {

            themeBtn.textContent = "🌙";

        }

    });

}


});
