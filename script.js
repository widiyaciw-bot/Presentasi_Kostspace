let currentSlide = 1;
const slides = document.querySelectorAll('.slide');
const totalSlides = slides.length;
const fullscreenBtn = document.getElementById('fullscreen-btn');

document.getElementById('total-slides').textContent = totalSlides;

// Inisialisasi Dots Navigasi
const dotsContainer = document.getElementById('slide-dots');
for (let i = 1; i <= totalSlides; i++) {
    const dot = document.createElement('div');
    dot.classList.add('dot');
    if (i === 1) dot.classList.add('active');
    dot.setAttribute('onclick', `goToSlide(${i})`);
    dotsContainer.appendChild(dot);
}

function updateSlideView() {
    slides.forEach((slide, index) => {
        slide.classList.remove('active');
        if (index + 1 === currentSlide) {
            slide.classList.add('active');
        }
    });

    // Update Dots
    const dots = document.querySelectorAll('.dot');
    dots.forEach((dot, index) => {
        dot.classList.remove('active');
        if (index + 1 === currentSlide) {
            dot.classList.add('active');
        }
    });

    document.getElementById('current-slide-num').textContent = currentSlide;
}

function changeSlide(direction) {
    currentSlide += direction;
    if (currentSlide > totalSlides) {
        currentSlide = 1; // Kembali ke slide awal jika lewat
    } else if (currentSlide < 1) {
        currentSlide = totalSlides;
    }
    updateSlideView();
}

function goToSlide(slideNum) {
    currentSlide = slideNum;
    updateSlideView();
}

function toggleFullscreen() {
    const target = document.documentElement;
    if (!document.fullscreenElement && !document.webkitFullscreenElement) {
        if (target.requestFullscreen) {
            target.requestFullscreen().catch(() => {});
        } else if (target.webkitRequestFullscreen) {
            target.webkitRequestFullscreen();
        }
    } else if (document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
    } else if (document.webkitExitFullscreen) {
        document.webkitExitFullscreen();
    }
}

function syncFullscreenButton() {
    if (!fullscreenBtn) return;
    const isFull = Boolean(document.fullscreenElement || document.webkitFullscreenElement);
    fullscreenBtn.textContent = isFull ? '🗗 Keluar Penuh' : '🖥️ Layar Penuh';
}

document.addEventListener('fullscreenchange', syncFullscreenButton);
document.addEventListener('webkitfullscreenchange', syncFullscreenButton);

// Navigasi Keyboard (Tombol Panah Kanan/Kiri)
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') {
        changeSlide(1);
    } else if (e.key === 'ArrowLeft') {
        changeSlide(-1);
    }
});
