document.addEventListener("DOMContentLoaded", () => {
    const preloader = document.getElementById("preloader");
    const loaderBar = document.getElementById("loaderBar");
    const loaderPercent = document.getElementById("loaderPercent");
    let progress = 0;

    const loadInterval = setInterval(() => {
        progress += Math.floor(Math.random() * 18) + 8;
        if (progress >= 100) {
            progress = 100;
            clearInterval(loadInterval);
            setTimeout(() => {
                preloader.classList.add("hidden");
                triggerCounters();
            }, 350);
        }
        loaderBar.style.width = `${progress}%`;
        loaderPercent.textContent = `${progress}%`;
    }, 80);

    const cursorDot = document.getElementById("cursorDot");
    const cursorOutline = document.getElementById("cursorOutline");

    window.addEventListener("mousemove", (e) => {
        if (!cursorDot || !cursorOutline) return;
        cursorDot.style.left = `${e.clientX}px`;
        cursorDot.style.top = `${e.clientY}px`;
        cursorOutline.animate(
            { left: `${e.clientX}px`, top: `${e.clientY}px` },
            { duration: 280, fill: "forwards" }
        );
    });

    const canvas = document.getElementById("particleCanvas");
    const ctx = canvas.getContext("2d");
    let particles = [];

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2.2 + 0.6;
            this.speedX = (Math.random() - 0.5) * 0.65;
            this.speedY = (Math.random() - 0.5) * 0.65;
            this.color = Math.random() > 0.5 ? "rgba(255, 42, 133, 0.6)" : "rgba(0, 245, 212, 0.6)";
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
            if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = this.color;
            ctx.fill();
        }
    }

    for (let i = 0; i < 75; i++) {
        particles.push(new Particle());
    }

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (let i = 0; i < particles.length; i++) {
            particles[i].update();
            particles[i].draw();
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.hypot(dx, dy);
                if (dist < 115) {
                    ctx.beginPath();
                    ctx.strokeStyle = `rgba(112, 0, 255, ${0.16 - dist / 750})`;
                    ctx.lineWidth = 0.8;
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }
        }
        requestAnimationFrame(animateParticles);
    }
    animateParticles();

    const navbar = document.getElementById("navbar");
    const mobileMenuBtn = document.getElementById("mobileMenuBtn");
    const navLinks = document.getElementById("navLinks");

    window.addEventListener("scroll", () => {
        navbar.classList.toggle("scrolled", window.scrollY > 40);
    });

    mobileMenuBtn.addEventListener("click", () => {
        navLinks.classList.toggle("open");
    });

    const themeCycleBtn = document.getElementById("themeCycleBtn");
    const themes = ["", "theme-emerald", "theme-solar"];
    const themeNames = ["Cyber Pink", "Quantum Emerald", "Solar Flare"];
    let themeIndex = 0;

    themeCycleBtn.addEventListener("click", () => {
        document.body.classList.remove(...themes.filter(Boolean));
        themeIndex = (themeIndex + 1) % themes.length;
        if (themes[themeIndex]) {
            document.body.classList.add(themes[themeIndex]);
        }
        showToast(`Rang rejimi almashtirildi: ${themeNames[themeIndex]}`);
    });

    const dynamicWord = document.getElementById("dynamicWord");
    const words = [
        "Unutilmas Shouga",
        "Raqamli Afsonaga",
        "3D Atmosferaga",
        "Global Festivalga"
    ];
    let wordIdx = 0;

    setInterval(() => {
        wordIdx = (wordIdx + 1) % words.length;
        dynamicWord.style.opacity = "0";
        setTimeout(() => {
            dynamicWord.textContent = words[wordIdx];
            dynamicWord.style.opacity = "1";
        }, 280);
    }, 3000);

    function triggerCounters() {
        document.querySelectorAll(".counter").forEach((counter) => {
            const target = +counter.dataset.target;
            let count = 0;
            const step = Math.ceil(target / 50);
            const timer = setInterval(() => {
                count += step;
                if (count >= target) {
                    counter.textContent = target;
                    clearInterval(timer);
                } else {
                    counter.textContent = count;
                }
            }, 30);
        });
    }

    const targetDate = new Date().getTime() + 14 * 24 * 60 * 60 * 1000 + 8 * 3600 * 1000;
    setInterval(() => {
        const now = new Date().getTime();
        const diff = targetDate - now;
        if (diff <= 0) return;

        const d = Math.floor(diff / (1000 * 60 * 60 * 24));
        const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const m = Math.floor((diff / (1000 * 60)) % 60);
        const s = Math.floor((diff / 1000) % 60);

        document.getElementById("days").textContent = String(d).padStart(2, "0");
        document.getElementById("hours").textContent = String(h).padStart(2, "0");
        document.getElementById("minutes").textContent = String(m).padStart(2, "0");
        document.getElementById("seconds").textContent = String(s).padStart(2, "0");
    }, 1000);

    const filterBtns = document.querySelectorAll(".filter-btn");
    const searchInput = document.getElementById("eventSearchInput");
    const eventsGrid = document.getElementById("eventsGrid");
    let currentCategory = "all";

    function filterEvents() {
        const query = searchInput.value.toLowerCase().trim();
        const cards = eventsGrid.querySelectorAll(".event-card");

        cards.forEach((card) => {
            const cat = card.dataset.category;
            const title = card.dataset.title.toLowerCase();
            const city = card.dataset.city.toLowerCase();
            const matchCat = currentCategory === "all" || cat === currentCategory;
            const matchSearch = title.includes(query) || city.includes(query);

            card.style.display = matchCat && matchSearch ? "flex" : "none";
        });
    }

    filterBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
            filterBtns.forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");
            currentCategory = btn.dataset.filter;
            filterEvents();
        });
    });

    searchInput.addEventListener("input", filterEvents);

    document.addEventListener("click", (e) => {
        const favBtn = e.target.closest(".fav-btn");
        if (favBtn) {
            favBtn.classList.toggle("liked");
            const icon = favBtn.querySelector("i");
            icon.classList.toggle("fa-regular");
            icon.classList.toggle("fa-solid");
            showToast(favBtn.classList.contains("liked") ? "Sevimlilar ro'yxatiga qo'shildi!" : "Sevimlilardan olib tashlandi");
        }
    });

    const stagePreview = document.getElementById("stagePreview");
    const stageImage = document.getElementById("stageImage");
    const stageModeLabel = document.getElementById("stageModeLabel");
    const stageTelemetry = document.getElementById("stageTelemetry");
    const modeButtons = document.querySelectorAll(".stage-mode-btn");

    const telemetryMap = {
        magenta: "Yorug'lik quvvati: 92% • Akustika: Dolby Atmos 360° • Zal sig'imi: 14,200",
        cyan: "Gologramma: 8K Lazer • AI Tarjimon: 18 til • Jonli stream: 45K tomoshabin",
        gold: "VIP Gala Rejimi • Simfonik Akustika • Maxsus yoritish harorati: 3200K"
    };

    modeButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            modeButtons.forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");

            const mode = btn.dataset.mode;
            stagePreview.classList.remove("mode-cyan", "mode-gold");
            if (mode !== "magenta") {
                stagePreview.classList.add(`mode-${mode}`);
            }

            stageImage.src = btn.dataset.img;
            stageModeLabel.textContent = btn.dataset.label;
            stageTelemetry.textContent = telemetryMap[mode];
            showToast(`Sahna atmosferasi o'zgardi: ${btn.querySelector("strong").textContent}`);
        });
    });

    const seatsGrid = document.getElementById("seatsGrid");
    const selectedSeatsCount = document.getElementById("selectedSeatsCount");
    const rows = ["A", "B", "C"];

    rows.forEach((row) => {
        for (let i = 1; i <= 8; i++) {
            const seat = document.createElement("button");
            seat.type = "button";
            seat.className = "seat-dot";
            seat.textContent = `${row}${i}`;
            seat.addEventListener("click", () => {
                seat.classList.toggle("selected");
                const total = seatsGrid.querySelectorAll(".seat-dot.selected").length;
                selectedSeatsCount.textContent = `${total} ta tanlandi`;
            });
            seatsGrid.appendChild(seat);
        }
    });

    const seasonPassToggle = document.getElementById("seasonPassToggle");
    const amounts = document.querySelectorAll(".plan-price .amount");
    const periods = document.querySelectorAll(".plan-price .period");

    seasonPassToggle.addEventListener("change", () => {
        const isSeason = seasonPassToggle.checked;
        amounts.forEach((el) => {
            el.textContent = isSeason ? el.dataset.season : el.dataset.single;
        });
        periods.forEach((el) => {
            el.textContent = isSeason ? "/ yiliga" : "/ kirish";
        });
        showToast(isSeason ? "Yillik Pass (-25% chegirma) yoqildi!" : "1 tadbirlik tarif tanlandi");
    });

    document.addEventListener("click", (e) => {
        const trigger = e.target.closest(".open-modal-btn");
        if (trigger) {
            const modalId = trigger.dataset.modal;
            const modal = document.getElementById(modalId);
            if (!modal) return;

            if (modalId === "ticketModal") {
                document.getElementById("modalEventTitle").textContent = trigger.dataset.event || "Tadbir Chiptasi";
                document.getElementById("modalEventPrice").textContent = trigger.dataset.price || "$99";
            }
            modal.classList.add("active");
        }

        if (e.target.closest(".modal-close") || e.target.classList.contains("modal-backdrop")) {
            document.querySelectorAll(".modal-backdrop").forEach((m) => m.classList.remove("active"));
        }
    });

    document.getElementById("ticketBookingForm").addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("guestName").value;
        const qty = document.getElementById("ticketQty").value;
        document.getElementById("ticketModal").classList.remove("active");
        e.target.reset();
        showToast(`Tabriklaymiz, ${name}! ${qty} dona QR-chipta tayyorlandi.`);
    });

    document.getElementById("createEventForm").addEventListener("submit", (e) => {
        e.preventDefault();
        const title = document.getElementById("newEventTitle").value;
        const category = document.getElementById("newEventCategory").value;
        const city = document.getElementById("newEventCity").value;
        const price = document.getElementById("newEventPrice").value;
        const dateParts = document.getElementById("newEventDate").value.trim().split(" ");
        const day = dateParts[0] || "20";
        const month = (dateParts[1] || "FEV").toUpperCase();

        const newCard = document.createElement("article");
        newCard.className = "event-card tilt-card reveal-up visible";
        newCard.dataset.category = category;
        newCard.dataset.title = title;
        newCard.dataset.city = city;

        newCard.innerHTML = `
            <div class="event-img-wrap">
                <img src="https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=800&q=80" alt="${title}">
                <span class="event-badge badge-pink">${category.toUpperCase()}</span>
                <button class="fav-btn" title="Sevimlilarga qo'shish"><i class="fa-regular fa-heart"></i></button>
                <div class="event-date-pill">
                    <strong>${day}</strong>
                    <span>${month}</span>
                </div>
            </div>
            <div class="event-body">
                <div class="event-meta">
                    <span><i class="fa-solid fa-location-dot"></i> ${city}</span>
                    <span><i class="fa-solid fa-users"></i> Yangi e'lon</span>
                </div>
                <h3>${title}</h3>
                <p>Foydalanuvchi tomonidan platformaga qo'shilgan eksklyuziv jonli tadbir.</p>
                <div class="event-footer">
                    <div class="price-box">
                        <small>Chipta narxi</small>
                        <strong>$${price}</strong>
                    </div>
                    <button class="btn-card-action open-modal-btn" data-modal="ticketModal" data-event="${title}" data-price="$${price}">
                        <span>Chipta Olish</span>
                        <i class="fa-solid fa-arrow-up-right-from-square"></i>
                    </button>
                </div>
            </div>
        `;

        eventsGrid.prepend(newCard);
        document.getElementById("createEventModal").classList.remove("active");
        e.target.reset();
        showToast(`"${title}" muvaffaqiyatli katalogga qo'shildi!`);
    });

    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightboxImg");
    const lightboxCaption = document.getElementById("lightboxCaption");

    document.querySelectorAll(".gallery-item").forEach((item) => {
        item.addEventListener("click", () => {
            lightboxImg.src = item.querySelector("img").src;
            lightboxCaption.textContent = item.dataset.caption || "";
            lightbox.classList.add("active");
        });
    });

    document.getElementById("lightboxClose").addEventListener("click", () => {
        lightbox.classList.remove("active");
    });

    lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) lightbox.classList.remove("active");
    });

    document.getElementById("newsletterForm").addEventListener("submit", (e) => {
        e.preventDefault();
        e.target.reset();
        showToast("Muvaffaqiyatli obuna bo'ldingiz!");
    });

    document.getElementById("scrollTopBtn").addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                }
            });
        },
        { threshold: 0.12 }
    );

    document.querySelectorAll(".reveal-up, .reveal-scale").forEach((el) => observer.observe(el));

    function showToast(message) {
        const container = document.getElementById("toastContainer");
        const toast = document.createElement("div");
        toast.className = "toast";
        toast.innerHTML = `<i class="fa-solid fa-circle-check" style="color: var(--accent);"></i><span>${message}</span>`;
        container.appendChild(toast);
        setTimeout(() => {
            toast.style.opacity = "0";
            toast.style.transform = "translateX(100%)";
            setTimeout(() => toast.remove(), 350);
        }, 3200);
    }
});