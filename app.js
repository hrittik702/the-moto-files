/* =====================================================================
   THE MOTO DIARIES — PREMIUM MOTION SYSTEM & INTERACTIVE SCRAPBOOK
===================================================================== */

(function () {
    "use strict";

    const motionQuery = matchMedia("(prefers-reduced-motion: reduce)");
    let prefersReducedMotion = motionQuery.matches;
    const isFinePointer = matchMedia("(hover: hover) and (pointer: fine)");
    const isLowPowerDevice = matchMedia("(pointer: coarse)").matches || navigator.hardwareConcurrency <= 4;
    const ease = "cubic-bezier(.18,.78,.22,1)";
    const spring = "cubic-bezier(.21,1.45,.38,1)";
    const byId = id => document.getElementById(id);

    // Never hide content pending an animation, even when an API is missing.
    function animate(el, frames, duration = 460, delay = 0, easing = ease) {
        if (prefersReducedMotion || !el?.animate) return;
        return el.animate(frames, { duration, delay, easing, fill: "backwards" });
    }
    function rise(el, delay = 0, offset = 24) {
        return animate(el, [{ opacity: 0, translate: "0 " + offset + "px" },
            { opacity: 1, translate: "0 0" }], 520, delay);
    }
    function pop(el) {
        animate(el, [{ scale: .9 }, { scale: 1 }], 330, 0, spring);
    }
    function bringIntoView(el, block = "center") {
        el.focus({ preventScroll: true });
        el.scrollIntoView({ block, behavior: prefersReducedMotion ? "instant" : "smooth" });
    }

    /* -----------------------------------------------------------------
       CURATED PHOTOGRAPH CATALOG (24 OPTIMIZED WEBP PHOTOS + EXACT DIMS)
    ------------------------------------------------------------------ */
    const PHOTOS = [
        { id: 1,  w: 640, h: 858,  caption: "Starlight & Sparkles",      category: "festive", icon: "✦", featured: true,  stack: true,  pos: "center 24%" },
        { id: 2,  w: 640, h: 1104, caption: "Main Character Energy",     category: "smiles",  icon: "♡", featured: true,  stack: false, pos: "center 45%" },
        { id: 3,  w: 640, h: 1120, caption: "Pretty in Pastel",          category: "festive", icon: "✧", featured: false, stack: false, pos: "center 45%" },
        { id: 4,  w: 640, h: 1138, caption: "That Million-Dollar Smile", category: "smiles",  icon: "★", featured: true,  stack: true,  pos: "center 8%"  },
        { id: 5,  w: 640, h: 854,  caption: "Pink Wall Aesthetic",       category: "style",   icon: "✦", featured: true,  stack: true,  pos: "center 25%" },
        { id: 6,  w: 640, h: 1138, caption: "Too Cool For Rules",        category: "style",   icon: "★", featured: false, stack: false, pos: "center 16%" },
        { id: 7,  w: 610, h: 1280, caption: "Royal Purple Vibes",        category: "festive", icon: "👑", featured: true,  stack: true,  pos: "center 2%"  },
        { id: 8,  w: 640, h: 1138, caption: "Cozy Bunny Mode",           category: "candid",  icon: "♡", featured: true,  stack: false, pos: "center 8%"  },
        { id: 9,  w: 640, h: 854,  caption: "Golden Hour Sunshine",      category: "candid",  icon: "☀", featured: false, stack: false, pos: "center 16%" },
        { id: 10, w: 640, h: 852,  caption: "Sunshine & Smiles",         category: "smiles",  icon: "✧", featured: false, stack: false, pos: "center 16%" },
        { id: 11, w: 640, h: 854,  caption: "Winter Breeze",             category: "candid",  icon: "✦", featured: false, stack: false, pos: "center 20%" },
        { id: 12, w: 640, h: 854,  caption: "Effortless Grace",          category: "festive", icon: "♡", featured: false, stack: false, pos: "center 12%" },
        { id: 13, w: 640, h: 1138, caption: "Classic Black Saree",       category: "style",   icon: "★", featured: false, stack: false, pos: "center 4%"  },
        { id: 14, w: 610, h: 1280, caption: "Golden Glow",               category: "festive", icon: "✦", featured: false, stack: false, pos: "center 12%" },
        { id: 15, w: 640, h: 854,  caption: "Balcony Daydreams",         category: "candid",  icon: "✧", featured: false, stack: false, pos: "center 18%" },
        { id: 16, w: 640, h: 1346, caption: "Open Skies",                category: "candid",  icon: "♡", featured: false, stack: false, pos: "center 56%" },
        { id: 17, w: 640, h: 854,  caption: "Breezy Pastel Blue",        category: "style",   icon: "✦", featured: false, stack: false, pos: "center 14%" },
        { id: 18, w: 604, h: 1064, caption: "Festive Sparkle",           category: "smiles",  icon: "★", featured: false, stack: false, pos: "center 14%" },
        { id: 19, w: 640, h: 1138, caption: "Birthday Queen Pose",       category: "style",   icon: "👑", featured: false, stack: false, pos: "center 42%" },
        { id: 20, w: 640, h: 854,  caption: "Cozy & Calm",               category: "candid",  icon: "✧", featured: false, stack: false, pos: "center 22%" },
        { id: 21, w: 610, h: 1280, caption: "Peachy & Bright",           category: "festive", icon: "♡", featured: false, stack: false, pos: "center 2%"  },
        { id: 22, w: 640, h: 1432, caption: "Desi Swag",                 category: "festive", icon: "★", featured: false, stack: false, pos: "center 40%" },
        { id: 23, w: 610, h: 1280, caption: "Traditional Charm",         category: "festive", icon: "✦", featured: false, stack: false, pos: "center 6%"  },
        { id: 24, w: 640, h: 854,  caption: "Soft & Sweet",              category: "smiles",  icon: "♡", featured: false, stack: false, pos: "center 12%" }
    ].map((p) => {
        const num = String(p.id).padStart(2, "0");
        return Object.assign(p, {
            src360: `assets/web/photo-${num}-360.webp`,
            src640: `assets/web/photo-${num}-640.webp`,
            full: `assets/web/photo-${num}.webp`
        });
    });

    const CATEGORY_LABELS = {
        festive: "Festive",
        smiles: "Smile",
        style: "Style",
        candid: "Candid"
    };

    /* -----------------------------------------------------------------
       DOCUMENT VISIBILITY & OFFSCREEN ANIMATION PAUSING
    ------------------------------------------------------------------ */
    document.addEventListener("visibilitychange", () => {
        document.body.classList.toggle("doc-hidden", document.hidden);
        if (document.hidden) {
            clearConfetti();
            stopFireworks();
            cancelAudioFade();
            if (!musicEnabled || musicPausedByVideo) music.pause();
            else music.volume = TARGET_MUSIC_VOL;
        } else if (wishCelebrated && wishInView && fwAnimId === null) {
            startFireworksShow();
        }
    });

    if ("IntersectionObserver" in window && !prefersReducedMotion) {
        const pauseObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                entry.target.classList.toggle("is-paused", !entry.isIntersecting);
            });
        }, { rootMargin: "80px 0px" });

        ["comicMarquee", "candlesRow", "hero"].forEach((id) => {
            const el = document.getElementById(id);
            if (el) pauseObserver.observe(el);
        });
    }

    /* -----------------------------------------------------------------
       DISCOVERABLE EASTER EGG TOAST
    ------------------------------------------------------------------ */
    const easterEggToast = document.getElementById("easterEggToast");
    let easterTimer = null;

    function showEasterEgg(message) {
        if (!easterEggToast || !message) return;
        easterEggToast.textContent = message;
        easterEggToast.classList.add("is-visible");
        if (easterTimer) clearTimeout(easterTimer);
        easterTimer = setTimeout(() => {
            easterEggToast.classList.remove("is-visible");
            easterTimer = null;
        }, 2800);
    }

    document.querySelectorAll(".easter-sticker").forEach((sticker) => {
        sticker.addEventListener("click", () => {
            const msg = sticker.dataset.easter;
            showEasterEgg(msg);
            pop(sticker);
            launchConfetti("mini", sticker);
        });
    });

    /* -----------------------------------------------------------------
       CONFETTI HELPER (ADAPTS TO DEVICE CAPABILITY & REDUCED MOTION)
    ------------------------------------------------------------------ */
    const CONFETTI_COLORS = ["#ff739e", "#ffda55", "#b397ff", "#f23e77", "#fffdf8"];
    const activeConfetti = new Set();
    function clearConfetti() {
        activeConfetti.forEach(piece => piece.remove());
        activeConfetti.clear();
    }
    function launchConfetti(intensity = "medium", origin) {
        if (prefersReducedMotion || document.hidden || !document.body.animate) return;
        const mini = intensity === "mini";
        const count = Math.min(78 - activeConfetti.size,
            Math.ceil((mini ? 9 : intensity === "grand" ? 48 : 30) * (isLowPowerDevice ? .65 : 1)));
        const rect = origin?.getBoundingClientRect();
        const x = rect ? rect.left + rect.width/2 : innerWidth/2;
        const y = rect ? rect.top + rect.height/2 : innerHeight*.56;
        const spray = mini ? 88 : Math.min(innerWidth*.64, 700);
        for (let i = 0; i < count; i++) {
            const piece = document.createElement("i");
            piece.className = "confetti";
            piece.setAttribute("aria-hidden", "true");
            piece.style.cssText = "left:" + x + "px;top:" + y + "px;background:" + CONFETTI_COLORS[i%5];
            activeConfetti.add(piece);
            document.body.appendChild(piece);
            const dx = (Math.random()*2-1)*spray;
            const dy = -(mini ? 85 : innerHeight*.56)*(.32+Math.random()*.75);
            const fall = mini ? 40 : innerHeight*.5;
            const flight = animate(piece, [
                { transform: "scale(.1)" },
                { transform: "translate("+dx*.72+"px,"+dy+"px) rotate(195deg)", offset:.37, opacity:1, easing:"ease-in" },
                { transform: "translate("+dx+"px,"+fall+"px) rotate(590deg)", opacity:0 }
            ], (mini ? 500 : 1200)*(1+Math.random()*.48), Math.random()*100, "linear");
            flight.onfinish = flight.oncancel = () => { piece.remove(); activeConfetti.delete(piece); };
        }
    }

    /* -----------------------------------------------------------------
       SMOOTH AUDIO CONTROLLER WITH FADE-IN / FADE-OUT
    ------------------------------------------------------------------ */
    const music = document.getElementById("backgroundMusic");
    const musicToggle = document.getElementById("musicToggle");

    const motoVideo = document.getElementById("motoVideo");

    const TARGET_MUSIC_VOL = 0.38;
    let musicEnabled = true;
    let musicPausedByVideo = false;
    let audioFadeRaf = null;

    function cancelAudioFade() {
        if (audioFadeRaf) {
            cancelAnimationFrame(audioFadeRaf);
            audioFadeRaf = null;
        }
    }

    function fadeAudio(targetVol, durationMs, onComplete) {
        if (!music) return;
        cancelAudioFade();
        if (document.hidden) {
            if (onComplete) onComplete();
            return;
        }

        // iOS can leave volume under hardware control. Never delay pausing in that case.
        const startVol = music.volume;
        const delta = targetVol - startVol;
        if (Math.abs(delta) < 0.005 || durationMs <= 0) {
            music.volume = Math.max(0, Math.min(1, targetVol));
            if (onComplete) onComplete();
            return;
        }

        const startTime = performance.now();
        function step(now) {
            const t = Math.min(1, (now - startTime) / durationMs);
            const eased = 1 - Math.pow(1 - t, 2);
            const volume = Math.max(0, Math.min(1, startVol + delta * eased));
            music.volume = volume;
            if (Math.abs(music.volume - volume) > .03) {
                audioFadeRaf = null;
                if (onComplete) onComplete();
                return;
            }
            if (t < 1) {
                audioFadeRaf = requestAnimationFrame(step);
            } else {
                audioFadeRaf = null;
                if (onComplete) onComplete();
            }
        }
        audioFadeRaf = requestAnimationFrame(step);
    }

    let playAttempt = 0;

    function updateMusicUI() {
        const playing = musicEnabled && !music.paused && !musicPausedByVideo;
        musicToggle.classList.toggle("is-playing", playing);
        musicToggle.setAttribute("aria-pressed", String(musicEnabled));
        musicToggle.title = !musicEnabled ? "Enable background music" :
            musicPausedByVideo ? "Music paused during video" : "Mute background music";
    }

    async function startMusicSmoothly() {
        const attempt = ++playAttempt;
        cancelAudioFade();
        try {
            music.volume = .01;
            await music.play();
            if (attempt !== playAttempt) return;
            fadeAudio(TARGET_MUSIC_VOL, 650);
        } catch {
            if (attempt !== playAttempt) return;
            musicEnabled = false;
            showEasterEgg("Music couldn’t start. Tap Music to retry.");
        }
        updateMusicUI();
    }
    musicToggle.addEventListener("click", () => {
        musicEnabled = !musicEnabled;
        musicPausedByVideo = musicEnabled && !motoVideo.paused && !motoVideo.ended;
        if (!musicEnabled) {
            playAttempt++;
            fadeAudio(0, 230, () => music.pause());
        } else if (!musicPausedByVideo) startMusicSmoothly();
        updateMusicUI();
    });

    /* -----------------------------------------------------------------
       CHAPTER 00 — UPGRADED BIRTHDAY ENTRANCE
    ------------------------------------------------------------------ */
    const overlay = byId("surpriseOverlay");
    const main = byId("mainContent");
    const trim = document.querySelector(".party-trim");
    const accents = [
        [9,21,4,-15,"lucky"], [20,14,5,5,"curl"], [6,79,3,22,"spark"],
        [23,86,4,14,"curl"], [82,18,4,-17,"spark"], [89,78,4,-8,"lucky"],
        [92,31,5,42,"curl"], [74,86,3,16,"spark"], [34,64,3,-12,"spark"],
        [64,72,4,20,"curl"], [28,45,2,6,"spark"], [70,48,2,10,"spark"],
        [12,38,2,7,"spark"], [80,37,2,9,"spark"], [14,84,1,-40], [4,30,1,28],
        [25,23,1,62], [31,76,1,28], [94,66,1,52], [77,29,1,-48],
        [74,14,1,40], [68,53,1,24], [31,53,1,-15], [60,88,1,-40]
    ];
    accents.forEach(([x,y,size,angle,shape], i) => {
        const color = ["#ffd94f","#ff719d","#ad8aff"][i % 3];
        const mark = shape === "curl"
            ? '<path d="M5 46Q8 17 28 23C53 31 28 49 29 30Q30 13 54 8" stroke="currentColor" fill="none" stroke-linecap="round" stroke-width="6"/>'
            : shape ? '<use href="#' + shape + '"/>' : '<rect x="15" width="30" height="60" rx="6" fill="currentColor"/>';
        trim.insertAdjacentHTML("beforeend", '<svg viewBox="0 0 60 60" class="' + (shape === "spark" ? "twinkle" : "") +
            '" style="left:' + x + '%;top:' + y + '%;--size:' + size + 'vw;--turn:' + angle + 'deg;color:' + color + '">' + mark + '</svg>');
    });
    rise(document.querySelector(".cover-copy"));
    document.querySelectorAll(".cover-snap").forEach((photo, i) => {
        animate(photo, [{ opacity: 0, translate: (i ? "52px" : "-52px") + " 30px", scale: .78 },
            { opacity: 1, translate: "0 0", scale: 1 }], 660, 120 + i*70, spring);
    });
    // Keep both hit areas stationary, including during the first frame.
    animate(byId("giftBox"), [{ opacity:.25, scale:.78 }, { opacity:1, scale:1 }], 520, 80, spring);
    animate(byId("openSurpriseBtn"), [{ opacity:.75 }, { opacity:1 }], 320);

    let opening = false;
    function openSurprise() {
        if (opening) return;
        opening = true;
        if (musicEnabled && music.paused && !musicPausedByVideo) startMusicSmoothly();
        const reveal = () => {
            overlay.hidden = true;
            document.body.classList.remove("surprise-locked");
            main.inert = false;
            window.scrollTo({top: 0, behavior: "instant"});
            document.querySelector(".hero-title").focus({ preventScroll: true });
            document.querySelectorAll(".hero-word").forEach((word, i) => {
                animate(word, [{ opacity:0, scale:.78, translate:"0 24px", rotate:"-5deg" },
                    { opacity:1, scale:1, translate:"0 0", rotate:"0deg" }], 470, i*105, spring);
            });
            animate(byId("heroPhotoMask"), [{clipPath:"inset(0 0 100%)"}, {clipPath:"inset(0 0 0%)"}], 780, 140);
            document.querySelectorAll(".hero-stagger, .floating-sticker").forEach((el, i) => rise(el, 310 + i*80));
            launchConfetti("medium");
            onScrollUpdate();
        };
        if (prefersReducedMotion || !overlay.animate) return reveal();
        animate(byId("giftBoxTrigger"), [{ scale: "1" }, { scale: "1.1 .83" }, { scale: "1" }], 320);
        const lid = byId("giftLid");
        lid.style.opacity = 0;
        animate(lid, [{opacity:1, transform:"none"}, {opacity:0, transform:"translate(-36px,-150px) rotate(-34deg)"}], 460, 145);
        launchConfetti("grand");
        const wipe = animate(overlay, [{opacity:1,clipPath:"circle(150% at 50% 56%)"},
            {opacity:0,clipPath:"circle(0% at 50% 56%)"}], 410, 480);
        wipe.finished.then(reveal, reveal);
    }
    byId("giftBoxTrigger").addEventListener("click", openSurprise);
    byId("openSurpriseBtn").addEventListener("click", openSurprise);

    const stars = Array.from(document.querySelectorAll(".constellation button"));
    const notes = [
        [byId("starTitle").textContent, byId("starMessage").textContent],
        ["For your wins", "Muskan, I hope you get to say “I did it!” a lot this year. Call me when you do. I want to be the loudest one cheering."],
        ["For the little things", "I hope an ordinary Tuesday gives you a photo you love, a story you can’t wait to tell, and a reason to smile all the way home."],
        ["For your dreams", "That wish you’re saving for the candles? I hope this is the year you get to see it come true."],
        ["For every day", "Even on the days we argue over the smallest things, I’m on your side. Happy birthday, Moto."]
    ];
    let currentWish = 0;
    const nextStar = byId("nextStar");
    function showWish(index) {
        currentWish = index;
        stars.forEach((star, i) => star.setAttribute("aria-pressed", String(i === index)));
        stars[index].classList.add("read");
        byId("starNumber").textContent = "Wish 0" + (index+1) + " / 05";
        [byId("starTitle").textContent, byId("starMessage").textContent] = notes[index];
        nextStar.textContent = index === stars.length-1 ? "Read again ↻" : "Next wish →";
        pop(stars[index]);
        rise(byId("starNote"), 0, 10);
        launchConfetti("mini", stars[index]);
    }
    stars[0].classList.add("read");
    stars.forEach((star, i) => star.addEventListener("click", () => showWish(i)));
    nextStar.addEventListener("click", () => showWish((currentWish + 1) % stars.length));

    /* -----------------------------------------------------------------
       PARALLAX & BACK TO TOP
    ------------------------------------------------------------------ */
    const backTop = document.getElementById("backTop");

    // Coalesce scroll events into one update per display frame.
    const layers = document.querySelectorAll("[data-parallax]");
    let scrollTicking = false;
    function onScrollUpdate() {
        scrollTicking = false;
        const y = window.scrollY;
        backTop.inert = !(overlay.hidden && y > 480 && !document.body.classList.contains("modal-open"));
        if (y < innerHeight*2 || prefersReducedMotion) layers.forEach(el => {
            el.style.translate = prefersReducedMotion || !isFinePointer.matches ? "" :
                "0 " + (-Math.min(y, 500)*Number(el.dataset.parallax)) + "px";
        });
        if (backTop) backTop.classList.toggle("show", y > 480);
    }

    window.addEventListener("scroll", () => {
        if (!scrollTicking) {
            scrollTicking = true;
            requestAnimationFrame(onScrollUpdate);
        }
    }, { passive: true });
    onScrollUpdate();

    /* -----------------------------------------------------------------
       CHAPTER 03 — MEMORY LANE (STACK-TO-SPREAD, REEL, GRID & LIGHTBOX)
    ------------------------------------------------------------------ */
    const polaroidStack = document.getElementById("polaroidStack");
    const storyReel = document.getElementById("storyReel");
    const reelPrev = document.getElementById("reelPrev");
    const reelNext = document.getElementById("reelNext");
    const polaroidGrid = document.getElementById("polaroidGrid");
    const filterButtons = document.querySelectorAll(".filter-button");
    const galleryCount = document.getElementById("galleryCount");

    let activeCategory = "all";
    let currentLightboxList = PHOTOS.slice();
    let currentLightboxIndex = 0;
    let lastFocusedBeforeLightbox = null;

    function buildPolaroidStack() {
        if (!polaroidStack) return;
        const stackPhotos = PHOTOS.filter((p) => p.stack);
        const frag = document.createDocumentFragment();

        stackPhotos.forEach((photo) => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "stack-card";
            btn.setAttribute("aria-label", `Expand signature photo: ${photo.caption}`);
            btn.innerHTML = `
                <img
                    src="${photo.src640}"
                    srcset="${photo.src360} 360w, ${photo.src640} 640w"
                    sizes="(max-width: 820px) 44vw, 250px"
                    width="${photo.w}"
                    height="${photo.h}"
                    alt="Muskan — ${photo.caption}"
                    style="object-position: ${photo.pos};"
                    loading="lazy"
                    decoding="async"
                >
                <strong>${photo.caption}</strong>
            `;
            btn.addEventListener("click", () => {
                openLightbox(stackPhotos, stackPhotos.findIndex((p) => p.id === photo.id), btn);
            });
            frag.appendChild(btn);
        });

        polaroidStack.appendChild(frag);
    }

    function buildStoryReel() {
        if (!storyReel) return;
        const featured = PHOTOS.filter((p) => p.featured);
        const frag = document.createDocumentFragment();

        featured.forEach((photo) => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "reel-card";
            btn.setAttribute("aria-label", `View photograph: ${photo.caption}`);
            btn.innerHTML = `
                <img
                    src="${photo.src360}"
                    srcset="${photo.src360} 360w, ${photo.src640} 640w"
                    sizes="245px"
                    width="${photo.w}"
                    height="${photo.h}"
                    alt="Muskan — ${photo.caption}"
                    style="object-position: ${photo.pos};"
                    loading="lazy"
                    decoding="async"
                >
                <strong>${photo.caption}</strong>
            `;
            btn.addEventListener("click", () => {
                openLightbox(featured, featured.findIndex((p) => p.id === photo.id), btn);
            });
            frag.appendChild(btn);
        });

        storyReel.appendChild(frag);

        if (reelPrev && reelNext) {
            reelPrev.addEventListener("click", () => storyReel.scrollBy({ left: -280, behavior: prefersReducedMotion ? "instant" : "smooth" }));
            reelNext.addEventListener("click", () => storyReel.scrollBy({ left: 280, behavior: prefersReducedMotion ? "instant" : "smooth" }));
        }
    }

    function spawnFloatingHeart(parentEl) {
        if (prefersReducedMotion || !parentEl) return;
        const heart = document.createElement("span");
        heart.className = "floating-heart-burst";
        heart.textContent = "♥";
        heart.setAttribute("aria-hidden", "true");
        parentEl.appendChild(heart);
        setTimeout(() => heart.remove(), 760);
    }

    function buildPolaroidGrid() {
        if (!polaroidGrid) return;
        const frag = document.createDocumentFragment();

        PHOTOS.forEach((photo) => {
            const card = document.createElement("div");
            card.className = "polaroid-card photo-reveal";
            card.dataset.category = photo.category;
            card.dataset.id = String(photo.id);

            card.innerHTML = `
                <button type="button" class="polaroid-photo-wrap" aria-label="Open ${photo.caption} in fullscreen lightbox">
                    <img
                        src="${photo.src360}"
                        srcset="${photo.src360} 360w, ${photo.src640} 640w"
                        sizes="(max-width: 820px) 46vw, (max-width: 1024px) 30vw, 260px"
                        width="${photo.w}"
                        height="${photo.h}"
                        alt="Muskan — ${photo.caption}"
                        style="object-position: ${photo.pos};"
                        loading="lazy"
                        decoding="async"
                    >
                </button>
                <div class="polaroid-footer">
                    <strong><span class="polaroid-badge">${CATEGORY_LABELS[photo.category]}</span>${photo.caption}</strong>
                    <button type="button" class="polaroid-like-btn" aria-pressed="false" aria-label="Send love to ${photo.caption}">♡</button>
                </div>
            `;

            const openThisPhoto = () => {
                const visiblePhotos = activeCategory === "all"
                    ? PHOTOS
                    : PHOTOS.filter((p) => p.category === activeCategory);
                const idx = visiblePhotos.findIndex((p) => p.id === photo.id);
                openLightbox(visiblePhotos, Math.max(0, idx), card.querySelector(".polaroid-photo-wrap"));
            };

            card.addEventListener("click", (e) => {
                if (e.target.closest(".polaroid-like-btn")) return;
                openThisPhoto();
            });

            const likeBtn = card.querySelector(".polaroid-like-btn");
            if (likeBtn) {
                likeBtn.addEventListener("click", (e) => {
                    e.stopPropagation();
                    const liked = likeBtn.classList.toggle("is-liked");
                    likeBtn.setAttribute("aria-pressed", String(liked));
                    likeBtn.textContent = liked ? "♥" : "♡";
                    if (liked) spawnFloatingHeart(card);
                });
            }

            frag.appendChild(card);
        });

        polaroidGrid.appendChild(frag);
    }

    buildPolaroidStack();
    buildStoryReel();
    buildPolaroidGrid();

    // Category filter handling
    filterButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            activeCategory = btn.dataset.filter || "all";

            filterButtons.forEach((b) => {
                const active = b === btn;
                b.classList.toggle("active", active);
                b.setAttribute("aria-pressed", String(active));
            });

            const cards = polaroidGrid ? Array.from(polaroidGrid.querySelectorAll(".polaroid-card")) : [];
            let shownCount = 0;
            const visibleCards = [];

            cards.forEach((card) => {
                const match = activeCategory === "all" || card.dataset.category === activeCategory;
                card.classList.toggle("is-hidden", !match);
                if (match) {
                    shownCount++;
                    visibleCards.push(card);
                }
            });

            if (galleryCount) {
                galleryCount.textContent = `Showing ${shownCount} ${shownCount === 1 ? "memory" : "memories"}`;
            }

            visibleCards.slice(0, 8).forEach((card, i) => rise(card, i*32, 12));
            onScrollUpdate();
        });
    });

    /* --- FULLSCREEN LIGHTBOX (SWIPE, KEYBOARD, DOUBLE-TAP HEART & FOCUS RETURN) --- */
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightboxImg");
    const lightboxImgBox = document.getElementById("lightboxImgBox");
    const lightboxHeartPop = document.getElementById("lightboxHeartPop");
    const lightboxCaption = document.getElementById("lightboxCaption");
    const lightboxCounter = document.getElementById("lightboxCounter");
    const lightboxClose = document.getElementById("lightboxClose");
    const lightboxPrev = document.getElementById("lightboxPrev");
    const lightboxNext = document.getElementById("lightboxNext");
    const lightboxStage = document.getElementById("lightboxStage");

    function triggerLightboxHeartPop() {
        if (!lightboxHeartPop) return;
        lightboxHeartPop.textContent = "♥";
        if (prefersReducedMotion) {
            showEasterEgg("♥ Sent a little love!");
            return;
        }
        animate(lightboxHeartPop, [{opacity:0, scale:1},{opacity:1, scale:4},{opacity:0, scale:5}], 790);
    }

    function renderLightboxPhoto(direction = 0) {
        const photo = currentLightboxList[currentLightboxIndex];
        lightboxImg.src = photo.full;
        lightboxImg.alt = "Muskan — " + photo.caption;
        lightboxCaption.textContent = photo.caption + " " + photo.icon;
        lightboxCounter.textContent = (currentLightboxIndex+1) + " / " + currentLightboxList.length;
        animate(byId("lightboxPolaroid"), [{opacity:.35, translate: direction*32+"px 0"}, {opacity:1, translate:"0 0"}], 245);
    }

    let savedLightboxScrollY = 0;

    function openLightbox(list, index, triggerEl) {
        if (!lightbox || !list.length) return;
        lastFocusedBeforeLightbox = triggerEl || document.activeElement;
        savedLightboxScrollY = window.scrollY;
        currentLightboxList = list;
        currentLightboxIndex = index;
        renderLightboxPhoto(0);
        lightbox.hidden = false;
        lightbox.prepend(musicToggle);

        // iPadOS Safari-safe background scroll lock preserving exact scroll position
        document.body.style.top = `-${savedLightboxScrollY}px`;
        document.body.classList.add("modal-open");

        main.inert = backTop.inert = true;
        animate(lightbox, [{opacity:0}, {opacity:1}], 210);
        if (lightboxClose) lightboxClose.focus();
    }

    function closeLightbox() {
        if (!lightbox || lightbox.hidden) return;
        swipe = lastTap = null;
        music.after(musicToggle);
        lightbox.hidden = true;
        main.inert = false;
        document.body.classList.remove("modal-open");
        document.body.style.top = "";
        window.scrollTo({ top: savedLightboxScrollY, behavior: "instant" });
        if (lastFocusedBeforeLightbox) {
            lastFocusedBeforeLightbox.focus({ preventScroll: true });
            const rect = lastFocusedBeforeLightbox.getBoundingClientRect();
            if (rect.bottom <= 0 || rect.top > innerHeight) {
                lastFocusedBeforeLightbox.scrollIntoView({ block: "center", behavior: "instant" });
            }
        }
        lastFocusedBeforeLightbox = null;
        onScrollUpdate();
    }

    function stepLightbox(delta) {
        if (!currentLightboxList.length) return;
        currentLightboxIndex = (currentLightboxIndex + delta + currentLightboxList.length) % currentLightboxList.length;
        renderLightboxPhoto(delta);
    }

    if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
    if (lightboxPrev) lightboxPrev.addEventListener("click", () => stepLightbox(-1));
    if (lightboxNext) lightboxNext.addEventListener("click", () => stepLightbox(1));

    if (lightbox) {
        lightbox.addEventListener("click", (e) => {
            if (e.target === lightbox) closeLightbox();
        });
    }

    document.addEventListener("keydown", (e) => {
        if (!lightbox || lightbox.hidden) return;
        if (e.key === "Tab") {
            if (e.shiftKey && document.activeElement === musicToggle) {
                e.preventDefault();
                lightboxNext.focus();
            } else if (!e.shiftKey && document.activeElement === lightboxNext) {
                e.preventDefault();
                musicToggle.focus();
            }
        }
        if (e.key === "Escape") closeLightbox();
        else if (e.key === "ArrowLeft") stepLightbox(-1);
        else if (e.key === "ArrowRight") stepLightbox(1);
    });

    // One-finger horizontal gestures only. Leave vertical movement and pinch zoom to the browser.
    let swipe = null;
    let lastTap = null;
    lightboxImgBox.addEventListener("dblclick", triggerLightboxHeartPop);
    lightboxStage.addEventListener("touchstart", e => {
        if (e.touches.length !== 1) {
            swipe = lastTap = null;
            return;
        }
        const { clientX, clientY } = e.touches[0];
        swipe = { x: clientX, y: clientY, time: e.timeStamp };
    }, { passive: true });
    lightboxStage.addEventListener("touchcancel", () => { swipe = lastTap = null; });
    lightboxStage.addEventListener("touchend", e => {
        const start = swipe;
        swipe = null;
        if (!start || e.touches.length || e.changedTouches.length !== 1) return;
        const dx = e.changedTouches[0].clientX - start.x;
        const dy = e.changedTouches[0].clientY - start.y;
        const elapsed = e.timeStamp - start.time;
        if (elapsed < 650 && Math.abs(dx) >= 50 && Math.abs(dx) > Math.abs(dy) * 1.5) {
            lastTap = null;
            stepLightbox(dx < 0 ? 1 : -1);
        } else if (elapsed < 300 && Math.hypot(dx,dy) < 14 && lightboxImgBox.contains(e.target)) {
            if (lastTap && start.time-lastTap.time < 300 &&
                Math.hypot(start.x-lastTap.x, start.y-lastTap.y) < 32) {
                triggerLightboxHeartPop();
                lastTap = null;
            } else lastTap = start;
        } else lastTap = null;
    }, { passive: true });

    /* -----------------------------------------------------------------
       CHAPTER 04 — MOTO CINEMA (SMOOTH AUDIO FADE & ERROR HANDLING)
    ------------------------------------------------------------------ */
    const videoStage = document.getElementById("videoStage");
    const cinemaPlayOverlay = document.getElementById("cinemaPlayOverlay");
    const cinemaStatus = document.getElementById("cinemaStatus");

    function openCurtains() {
        if (videoStage) videoStage.classList.add("curtains-open");
    }

    if (cinemaPlayOverlay && motoVideo) {
        cinemaPlayOverlay.addEventListener("click", () => {
            openCurtains();
            motoVideo.focus({ preventScroll: true });
            cinemaPlayOverlay.classList.add("is-hidden");
            motoVideo.play().catch(() => {
                cinemaPlayOverlay.classList.remove("is-hidden");
                if (cinemaStatus) cinemaStatus.textContent = "TAP PLAY TO START";
            });
        });
    }

    if (motoVideo) {
        motoVideo.addEventListener("play", () => {
            openCurtains();
            cinemaPlayOverlay.classList.add("is-hidden");
            cinemaPlayOverlay.inert = true;
            if (cinemaStatus) cinemaStatus.textContent = "NOW PLAYING 🎬";

            if (musicEnabled) {
                playAttempt++;
                musicPausedByVideo = true;
                updateMusicUI();
                fadeAudio(0, 420, () => {
                    if (musicPausedByVideo) music.pause();
                });
            }
        });

        const handleVideoStop = (statusLabel) => {
            if (cinemaStatus) cinemaStatus.textContent = statusLabel;
            if (music && musicEnabled && musicPausedByVideo) {
                musicPausedByVideo = false;
                startMusicSmoothly();
            }
        };

        motoVideo.addEventListener("pause", () => {
            if (!motoVideo.ended) handleVideoStop("PAUSED");
        });

        motoVideo.addEventListener("ended", () => {
            cinemaPlayOverlay.inert = false;
            cinemaPlayOverlay.classList.remove("is-hidden");
            handleVideoStop("REPLAY ANYTIME 🎂");
        });

        motoVideo.addEventListener("error", () => {
            cinemaPlayOverlay.inert = false;
            cinemaPlayOverlay.classList.remove("is-hidden");
            handleVideoStop("UNABLE TO PLAY VIDEO");
        });
    }

    /* -----------------------------------------------------------------
       CHAPTER 05 — CINEMATIC BIRTHDAY FINALE
    ------------------------------------------------------------------ */
    const wishSection = document.getElementById("make-a-wish");
    const candles = Array.from(document.querySelectorAll(".candle"));
    const candleCounter = document.getElementById("candleCounter");
    const blowAllBtn = document.getElementById("blowAllBtn");
    const relightBtn = document.getElementById("relightBtn");
    const wishFinale = document.getElementById("wishFinale");
    let wishCelebrated = false;
    let wishInView = false;
    const blowTimers = [];

    function clearBlowTimers() {
        while (blowTimers.length) clearTimeout(blowTimers.pop());
    }

    function updateCandleStatus() {
        const remaining = candles.filter((c) => c.classList.contains("lit")).length;

        if (remaining > 0) {
            if (candleCounter) {
                candleCounter.textContent = remaining === 1
                    ? "🕯️ 1 candle left — make your wish and blow it out!"
                    : `🕯️ ${remaining} candles glowing — tap to blow them out!`;
            }
        } else {
            if (candleCounter) {
                candleCounter.textContent = "🎉 All candles blown out! Happy Birthday, Muskan!";
            }
            if (!wishCelebrated) {
                triggerGrandBirthdayFinale();
            }
        }
    }

    function extinguishCandle(candle) {
        if (!candle || !candle.classList.contains("lit")) return;
        candle.classList.remove("lit");
        candle.classList.add("out");
        candle.setAttribute("aria-label", `Candle ${candle.dataset.candle} extinguished`);

        candle.setAttribute("aria-disabled", "true");
        pop(candle);
        updateCandleStatus();
    }

    function showFinalPage() {
        wishFinale.focus({ preventScroll: true });
        wishSection.scrollIntoView({ block: "start", behavior: prefersReducedMotion ? "instant" : "smooth" });
    }

    function triggerGrandBirthdayFinale() {
        wishCelebrated = true;
        clearConfetti();

        if (wishSection) wishSection.classList.add("is-celebrating");
        if (blowAllBtn) blowAllBtn.hidden = true;
        if (relightBtn) relightBtn.hidden = false;

        launchConfetti("grand");
        wishFinale.hidden = false;
        showFinalPage();
        startFireworksShow();
        animate(wishFinale.querySelector(".last-photo"), [{scale:.72, opacity:0, rotate:"-16deg"},
            {scale:1, opacity:1, rotate:"0deg"}], 720, 90, spring);
        Array.from(wishFinale.querySelector(".last-words").children).forEach((el, i) => rise(el, i*95));
    }

    function relightAllCandles() {
        clearBlowTimers();
        clearConfetti();
        stopFireworks();
        wishCelebrated = false;

        if (wishSection) wishSection.classList.remove("is-celebrating");
        candles.forEach((c) => {
            c.classList.remove("out");
            c.classList.add("lit");
            c.removeAttribute("aria-disabled");
            c.setAttribute("aria-label", `Blow out candle ${c.dataset.candle}`);
        });
        if (blowAllBtn) blowAllBtn.hidden = false;
        if (relightBtn) relightBtn.hidden = true;
        if (wishFinale) wishFinale.hidden = true;
        bringIntoView(candles[0]);
        updateCandleStatus();
    }

    candles.forEach((candle) => {
        candle.addEventListener("click", () => extinguishCandle(candle));
    });

    if (blowAllBtn) {
        blowAllBtn.addEventListener("click", () => {
            clearBlowTimers();
            const litCandles = candles.filter((c) => c.classList.contains("lit"));
            litCandles.forEach((c, idx) => {
                const tid = setTimeout(() => extinguishCandle(c), prefersReducedMotion ? 0 : idx * 130);
                blowTimers.push(tid);
            });
        });
    }

    if (relightBtn) relightBtn.addEventListener("click", relightAllCandles);

    /* -----------------------------------------------------------------
       LIGHTWEIGHT SELF-TERMINATING CANVAS FIREWORKS
    ------------------------------------------------------------------ */
    const fwCanvas = document.getElementById("fireworksCanvas");
    let fwAnimId = null;
    function stopFireworks() {
        if (fwAnimId === null) return;
        cancelAnimationFrame(fwAnimId);
        fwAnimId = null;
        // Release the full-screen backing store between celebrations.
        fwCanvas.width = fwCanvas.height = 1;
    }

    function startFireworksShow() {
        if (prefersReducedMotion || document.hidden) return;
        const ctx = fwCanvas.getContext("2d");
        if (!ctx) return;
        stopFireworks();
        const dpr = Math.min(devicePixelRatio || 1, isLowPowerDevice ? 1 : 1.5);
        const w = innerWidth;
        const h = innerHeight;
        fwCanvas.width = w * dpr;
        fwCanvas.height = h * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.lineCap = "round";

        // Elapsed time keeps trajectories and duration consistent on high refresh displays.
        const radius = Math.min(185, w * .25, h * .23);
        const count = isLowPowerDevice ? 19 : 32;
        const bursts = [
            [0, .16, .32, "#ffdd67"], [400, .84, .26, "#ff93b4"],
            [960, .57, .21, "#e1ccff"], [1490, .10, .68, "#ff93b4"],
            [1770, .90, .64, "#ffdd67"], [2220, .34, .23, "#ffdb95"]
        ].slice(0, isLowPowerDevice ? 4 : 6).map(([delay, x, y, color]) => ({
            delay, x: x*w, y: y*h, color,
            rays: Array.from({length: count}, (_, i) => {
                const angle = 2 * Math.PI * i/count + Math.random()*.1;
                const length = radius * (.6 + Math.random()*.5);
                return [Math.cos(angle)*length, Math.sin(angle)*length];
            })
        }));
        const cycleDuration = bursts.at(-1).delay + 1500;
        let started = performance.now();
        function paint(now) {
            if (!wishCelebrated || prefersReducedMotion || document.hidden) {
                stopFireworks();
                return;
            }
            const elapsed = now - started;
            ctx.clearRect(0, 0, w, h);
            for (const {delay, x, y, color, rays} of bursts) {
                const t = (elapsed - delay)/1100;
                if (t < 0 || t >= 1) continue;
                const progress = 1 - (1-t)**3;
                const tail = Math.max(0, progress - .19*(1-t));
                const drop = t*t*radius*.5;
                ctx.globalAlpha = 1 - t*t;
                ctx.strokeStyle = color;
                ctx.lineWidth = 2.8*(1-t) + .5;
                ctx.beginPath();
                for (const [dx,dy] of rays) {
                    ctx.moveTo(x + dx*tail, y + dy*tail + drop - 6*t);
                    ctx.lineTo(x + dx*progress, y + dy*progress + drop);
                }
                ctx.stroke();
            }
            if (elapsed >= cycleDuration) {
                started = now;
            }
            fwAnimId = requestAnimationFrame(paint);
        }
        fwAnimId = requestAnimationFrame(paint);
    }

    // Animate each page once. The gallery remains fully usable without observers.
    const entryTargets = document.querySelectorAll(".page-reveal, .photo-reveal, .stack-card");
    if ("IntersectionObserver" in window) {
        const entrances = new IntersectionObserver(entries => {
            let order = 0;
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                const el = entry.target;
                entrances.unobserve(el);
                const delay = Math.min(order++ * 62, 260);
                if (el === byId("cinemaTheater")) openCurtains();
                if (el.classList.contains("stack-card")) {
                    const index = Array.from(polaroidStack.children).indexOf(el);
                    animate(el, [{opacity:0, translate: (1.5-index)*42+"px 24px", rotate:"8deg"},
                        {opacity:1, translate:"0 0", rotate:"0deg"}], 640, delay, spring);
                } else {
                    rise(el, delay);
                }
            });
        }, {rootMargin: "0px 0px -5%"});
        entryTargets.forEach(el => entrances.observe(el));
        const finaleObserver = new IntersectionObserver(entries => {
            wishInView = entries[0].isIntersecting;
            if (!wishCelebrated) return;
            if (wishInView) {
                if (fwAnimId === null) startFireworksShow();
            } else {
                stopFireworks();
            }
        });
        finaleObserver.observe(wishSection);
    } else openCurtains();

    // A light perspective tilt is reserved for real mouse input.
    const portrait = byId("heroPhotoFrame");
    portrait.addEventListener("pointermove", e => {
        if (prefersReducedMotion || !isFinePointer.matches || e.pointerType !== "mouse") return;
        const r = portrait.getBoundingClientRect();
        const x = (e.clientX-r.left)/r.width-.5;
        const y = (e.clientY-r.top)/r.height-.5;
        portrait.style.transform = "perspective(920px) rotate(2.4deg) rotateY("+x*10+"deg) rotateX("+y*-10+"deg)";
    });
    portrait.addEventListener("pointerleave", () => portrait.style.transform = "");
    function syncMotion() {
        prefersReducedMotion = motionQuery.matches;
        document.documentElement.classList.toggle("reduced", prefersReducedMotion);
        if (prefersReducedMotion) {
            clearConfetti();
            stopFireworks();
            portrait.style.transform = "";
            document.getAnimations?.().forEach(anim => {
                if (Number.isFinite(anim.effect?.getTiming().iterations) && anim.playbackRate) anim.finish();
            });
        }
        onScrollUpdate();
    }

    syncMotion();
    motionQuery.addEventListener("change", syncMotion);
    let previousWidth = innerWidth;
    window.addEventListener("resize", () => {
        if (innerWidth !== previousWidth) {
            if (wishCelebrated && wishInView) startFireworksShow();
            else stopFireworks();
        }
        previousWidth = innerWidth;
        onScrollUpdate();
    }, { passive: true });
})();
