/**
 * ==========================================================================
 * Mohamed & Radwa — Engagement Digital Gift Website Script
 * Clean Configuration & Interactive Features
 * ==========================================================================
 */

// --------------------------------------------------------------------------
// 1. Mohamed's Easily Editable Configuration Object
// --------------------------------------------------------------------------
const CONFIG = {
    groomName: "محمد",
    brideName: "رضوى",
    // Engagement Date Format: YYYY-MM-DDTHH:MM:SS (4th September 2025)
    engagementDate: "2025-09-04T00:00:00",
    
    // Custom Audio File (Tamer Hosny - Malakat Jamal Al Kown)
    audioFilePath: "music/Albumaty.Com_tamr_hsni_mlkt_gmal_alkwn_-_ma_alshamy.mp3",
    
    // Love Letter Text (Can be customized at any time)
    loveLetter: {
        greeting: "رضوى العزيزة،",
        paragraph1: "مش عارف إذا كان الكلام يقدر يوصف قد إيه وجودك فرق في حياتي، لكن عارف إن في حاجات كتير بقت أجمل من يوم ما بقيتي جزء منها...",
        paragraph2: "كل التفاصيل الصغيرة وياكي ليها طعم تاني، وكل ضحكة بتطلع منك بتنوّر يومي وتخليني متأكد إن ربنا اختارلي الأفضل. بدعاء قلبي كل يوم، بتمنى نفضل سوا، ونبني بيت مليان دفا وضحكات مابتخلصش.",
        paragraph3: "إنتِ مش بس خطيبتي، إنتِ رفيقة دربي وأجمل هدية في عمري كله.",
        signature: "المخلص لكِ دائماً، Mohamed ❤️"
    }
};

document.addEventListener("DOMContentLoaded", () => {
    initOpeningScreen();
    initNavbar();
    initAmbientParticles();
    initScrollReveals();
    initLiveCounter();
    initGalleryLightbox();
    initSurpriseModal();
    initAudioPlayer();
});

/* --------------------------------------------------------------------------
   2. Opening Screen Landing Transition
   -------------------------------------------------------------------------- */
function initOpeningScreen() {
    const enterBtn = document.getElementById("enter-story-btn");
    const openingScreen = document.getElementById("opening-screen");
    const introSection = document.getElementById("introduction");
    const restartBtn = document.getElementById("restart-story-btn");

    if (enterBtn && openingScreen) {
        enterBtn.addEventListener("click", () => {
            openingScreen.classList.add("fade-out-screen");
            setTimeout(() => {
                openingScreen.style.display = "none";
                if (introSection) {
                    introSection.scrollIntoView({ behavior: "smooth" });
                }
            }, 600);
        });
    }

    if (restartBtn) {
        restartBtn.addEventListener("click", () => {
            if (openingScreen) {
                openingScreen.style.display = "flex";
                openingScreen.classList.remove("fade-out-screen");
            }
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }
}

/* --------------------------------------------------------------------------
   3. Navbar Scroll Effect & Mobile Menu
   -------------------------------------------------------------------------- */
function initNavbar() {
    const navbar = document.getElementById("main-navbar");
    const hamburger = document.getElementById("nav-hamburger");
    const navMenu = document.getElementById("nav-menu");
    const navLinks = document.querySelectorAll(".nav-link");

    // Scroll Blur Effect
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            navbar?.classList.add("scrolled");
        } else {
            navbar?.classList.remove("scrolled");
        }

        // Active Link Highlight
        let currentSectionId = "";
        const sections = document.querySelectorAll("section");
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.offsetHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute("id") || "";
            }
        });

        navLinks.forEach(link => {
            link.classList.remove("active");
            if (link.getAttribute("href") === `#${currentSectionId}`) {
                link.classList.add("active");
            }
        });
    });

    // Mobile Hamburger Toggle
    hamburger?.addEventListener("click", () => {
        navMenu?.classList.toggle("active");
        hamburger?.classList.toggle("active");
    });

    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            navMenu?.classList.remove("active");
            hamburger?.classList.remove("active");
        });
    });
}

/* --------------------------------------------------------------------------
   4. Ambient Floating Dust/Stars Particle Canvas
   -------------------------------------------------------------------------- */
function initAmbientParticles() {
    const canvas = document.getElementById("ambient-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    window.addEventListener("resize", () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });

    const particles = [];
    const particleCount = 45;

    for (let i = 0; i < particleCount; i++) {
        particles.push({
            x: Math.random() * width,
            y: Math.random() * height,
            radius: Math.random() * 2.2 + 0.8,
            color: Math.random() > 0.4 ? "rgba(212, 175, 55, " : "rgba(200, 141, 139, ",
            alpha: Math.random() * 0.6 + 0.2,
            speedY: Math.random() * 0.3 + 0.1,
            speedX: Math.random() * 0.2 - 0.1,
            pulse: Math.random() * 0.02
        });
    }

    function render() {
        ctx.clearRect(0, 0, width, height);

        particles.forEach(p => {
            p.y -= p.speedY;
            p.x += p.speedX;
            p.alpha += Math.sin(Date.now() * 0.002) * p.pulse;

            if (p.y < 0) {
                p.y = height + 10;
                p.x = Math.random() * width;
            }
            if (p.x < 0 || p.x > width) {
                p.speedX *= -1;
            }

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fillStyle = `${p.color}${Math.max(0.1, Math.min(0.8, p.alpha))})`;
            ctx.fill();
        });

        requestAnimationFrame(render);
    }

    render();
}

/* --------------------------------------------------------------------------
   5. Intersection Observer Scroll Reveal
   -------------------------------------------------------------------------- */
function initScrollReveals() {
    const revealElements = document.querySelectorAll("[data-reveal]");

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = entry.target.getAttribute("data-delay") || 0;
                setTimeout(() => {
                    entry.target.classList.add("revealed");
                }, parseInt(delay));
            }
        });
    }, {
        threshold: 0.12
    });

    revealElements.forEach(el => observer.observe(el));
}

/* --------------------------------------------------------------------------
   6. Live Counter Logic
   -------------------------------------------------------------------------- */
function initLiveCounter() {
    const daysEl = document.getElementById("days-val");
    const hoursEl = document.getElementById("hours-val");
    const minutesEl = document.getElementById("minutes-val");
    const secondsEl = document.getElementById("seconds-val");

    if (!daysEl || !hoursEl || !minutesEl || !secondsEl) return;

    const startDate = new Date(CONFIG.engagementDate).getTime();

    function updateCounter() {
        const now = new Date().getTime();
        const diff = Math.abs(now - startDate);

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);

        daysEl.textContent = days < 10 ? `0${days}` : days.toString();
        hoursEl.textContent = hours < 10 ? `0${hours}` : hours.toString();
        minutesEl.textContent = minutes < 10 ? `0${minutes}` : minutes.toString();
        secondsEl.textContent = seconds < 10 ? `0${seconds}` : seconds.toString();
    }

    updateCounter();
    setInterval(updateCounter, 1000);
}

/* --------------------------------------------------------------------------
   7. Photo Gallery Lightbox Modal
   -------------------------------------------------------------------------- */
function initGalleryLightbox() {
    const cards = document.querySelectorAll(".gallery-card");
    const modal = document.getElementById("lightbox-modal");
    const modalImg = document.getElementById("lightbox-img");
    const modalCaption = document.getElementById("lightbox-caption");
    const closeBtn = document.getElementById("lightbox-close");
    const prevBtn = document.getElementById("lightbox-prev");
    const nextBtn = document.getElementById("lightbox-next");

    let currentIndex = 0;
    const galleryItems = Array.from(cards).map(card => ({
        src: card.getAttribute("data-src") || "",
        caption: card.getAttribute("data-caption") || ""
    }));

    function showImage(index) {
        if (index < 0) index = galleryItems.length - 1;
        if (index >= galleryItems.length) index = 0;
        currentIndex = index;

        if (modalImg && modalCaption) {
            modalImg.src = galleryItems[currentIndex].src;
            modalCaption.textContent = galleryItems[currentIndex].caption;
        }
    }

    cards.forEach((card, index) => {
        card.addEventListener("click", () => {
            showImage(index);
            modal?.classList.add("active");
        });
    });

    closeBtn?.addEventListener("click", () => modal?.classList.remove("active"));
    prevBtn?.addEventListener("click", () => showImage(currentIndex - 1));
    nextBtn?.addEventListener("click", () => showImage(currentIndex + 1));

    modal?.addEventListener("click", (e) => {
        if (e.target === modal) modal.classList.remove("active");
    });

    document.addEventListener("keydown", (e) => {
        if (!modal?.classList.contains("active")) return;
        if (e.key === "Escape") modal.classList.remove("active");
        if (e.key === "ArrowLeft") showImage(currentIndex + 1);
        if (e.key === "ArrowRight") showImage(currentIndex - 1);
    });

    // Touch Swipe Gesture for Mobile Lightbox
    let touchStartX = 0;
    let touchEndX = 0;

    modal?.addEventListener("touchstart", (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    modal?.addEventListener("touchend", (e) => {
        touchEndX = e.changedTouches[0].screenX;
        if (touchEndX < touchStartX - 40) {
            showImage(currentIndex + 1);
        }
        if (touchEndX > touchStartX + 40) {
            showImage(currentIndex - 1);
        }
    }, { passive: true });
}

/* --------------------------------------------------------------------------
   8. Surprise Interactive Modal
   -------------------------------------------------------------------------- */
function initSurpriseModal() {
    const triggerBtn = document.getElementById("surprise-trigger-btn");
    const modal = document.getElementById("surprise-modal");
    const closeBtn = document.getElementById("surprise-close-btn");
    const okBtn = document.getElementById("surprise-ok-btn");

    function openModal() {
        modal?.classList.add("active");
        createConfettiSparkles();
    }

    function closeModal() {
        modal?.classList.remove("active");
    }

    triggerBtn?.addEventListener("click", openModal);
    closeBtn?.addEventListener("click", closeModal);
    okBtn?.addEventListener("click", closeModal);

    modal?.addEventListener("click", (e) => {
        if (e.target === modal) closeModal();
    });
}

function createConfettiSparkles() {
    const container = document.body;
    for (let i = 0; i < 30; i++) {
        const star = document.createElement("div");
        star.style.position = "fixed";
        star.style.left = `${Math.random() * 100}vw`;
        star.style.top = `-20px`;
        star.style.zIndex = "1001";
        star.style.pointerEvents = "none";
        star.style.color = Math.random() > 0.5 ? "#D4AF37" : "#C88D8B";
        star.style.fontSize = `${Math.random() * 20 + 12}px`;
        star.textContent = Math.random() > 0.5 ? "✨" : "💖";
        star.style.transition = "transform 3s cubic-bezier(0.25, 1, 0.5, 1), opacity 3s";
        
        container.appendChild(star);

        setTimeout(() => {
            star.style.transform = `translateY(${window.innerHeight + 50}px) rotate(${Math.random() * 360}deg)`;
            star.style.opacity = "0";
        }, 50);

        setTimeout(() => star.remove(), 3200);
    }
}

/* --------------------------------------------------------------------------
   9. Web Audio Romantic Synthesizer & Music Player
   -------------------------------------------------------------------------- */
function initAudioPlayer() {
    const musicBtn = document.getElementById("music-toggle-btn");
    const statusText = document.getElementById("music-status-text");
    const iconEl = document.getElementById("music-icon-el");
    const audioElement = document.getElementById("bg-music");

    let isPlaying = false;
    let synthAudioContext = null;
    let synthTimer = null;

    function startAudio() {
        if (isPlaying) return;
        if (audioElement) {
            audioElement.play().then(() => {
                setPlayingState(true);
            }).catch(() => {
                playSynthesizerRomance();
                setPlayingState(true);
            });
        } else {
            playSynthesizerRomance();
            setPlayingState(true);
        }
    }

    // Auto-play on first click anywhere (or on 'ابدئي الحكاية' button)
    function handleFirstUserInteraction() {
        startAudio();
        document.removeEventListener("click", handleFirstUserInteraction);
        document.removeEventListener("touchstart", handleFirstUserInteraction);
    }

    document.addEventListener("click", handleFirstUserInteraction, { once: true });
    document.addEventListener("touchstart", handleFirstUserInteraction, { once: true });

    musicBtn?.addEventListener("click", (e) => {
        e.stopPropagation(); // avoid double toggle from document click listener
        if (!isPlaying) {
            startAudio();
        } else {
            if (audioElement) audioElement.pause();
            stopSynthesizerRomance();
            setPlayingState(false);
        }
    });

    function setPlayingState(playing) {
        isPlaying = playing;
        if (playing) {
            musicBtn?.classList.add("playing");
            if (statusText) statusText.textContent = "إيقاف النغمة";
            if (iconEl) iconEl.textContent = "🎶";
        } else {
            musicBtn?.classList.remove("playing");
            if (statusText) statusText.textContent = "تشغيل النغمة";
            if (iconEl) iconEl.textContent = "🎵";
        }
    }

    // Soft Ambient Romance Melody Synthesizer Fallback
    function playSynthesizerRomance() {
        if (synthAudioContext) return;

        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        synthAudioContext = new AudioCtx();

        // Gentle Romantic Arpeggio Notes (Frequency in Hz)
        const notes = [261.63, 329.63, 392.00, 493.88, 523.25, 392.00, 329.63];
        let noteIndex = 0;

        function playNextNote() {
            if (!synthAudioContext || synthAudioContext.state === "closed") return;

            const osc = synthAudioContext.createOscillator();
            const gain = synthAudioContext.createGain();

            osc.type = "sine";
            osc.frequency.setValueAtTime(notes[noteIndex], synthAudioContext.currentTime);

            gain.gain.setValueAtTime(0, synthAudioContext.currentTime);
            gain.gain.linearRampToValueAtTime(0.08, synthAudioContext.currentTime + 0.3);
            gain.gain.exponentialRampToValueAtTime(0.001, synthAudioContext.currentTime + 2.5);

            osc.connect(gain);
            gain.connect(synthAudioContext.destination);

            osc.start();
            osc.stop(synthAudioContext.currentTime + 2.5);

            noteIndex = (noteIndex + 1) % notes.length;
        }

        playNextNote();
        synthTimer = setInterval(playNextNote, 800);
    }

    function stopSynthesizerRomance() {
        if (synthTimer) clearInterval(synthTimer);
        if (synthAudioContext) {
            synthAudioContext.close();
            synthAudioContext = null;
        }
    }
}
