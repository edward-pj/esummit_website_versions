// ===== PARALLAX STAR FIELD =====
function createStarField() {
    const layers = [
        { id: 'starsDeep', count: 200, sizeRange: [1, 1], colorChance: 0 },
        { id: 'starsMid', count: 120, sizeRange: [1, 2], colorChance: 0.05 },
        { id: 'starsNear', count: 60, sizeRange: [2, 3], colorChance: 0.1 },
        { id: 'starsColored', count: 25, sizeRange: [2, 4], colorChance: 1 }
    ];
    const colors = ['star-blue', 'star-red', 'star-green', 'star-yellow'];

    layers.forEach(layer => {
        const el = document.getElementById(layer.id);
        if (!el) return;
        el.innerHTML = '';
        for (let i = 0; i < layer.count; i++) {
            const star = document.createElement('div');
            star.classList.add('star');
            const size = Math.random() * (layer.sizeRange[1] - layer.sizeRange[0]) + layer.sizeRange[0];
            star.style.width = `${size}px`;
            star.style.height = `${size}px`;
            star.style.left = `${Math.random() * 100}%`;
            star.style.top = `${Math.random() * 100}%`;
            if (Math.random() < layer.colorChance) {
                star.classList.add(colors[Math.floor(Math.random() * colors.length)]);
                star.style.opacity = (0.4 + Math.random() * 0.5).toString();
            } else {
                star.classList.add('star-white');
                star.style.opacity = (0.15 + Math.random() * 0.6).toString();
            }
            star.style.animation = `twinkle ${3 + Math.random() * 6}s ease-in-out ${Math.random() * 5}s infinite`;
            el.appendChild(star);
        }
    });

    if (!document.getElementById('twinkle-style')) {
        const style = document.createElement('style');
        style.id = 'twinkle-style';
        style.textContent = `@keyframes twinkle { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }`;
        document.head.appendChild(style);
    }
}

// ===== PARALLAX PIXEL SPRITES (game characters floating in space) =====
function createSprites() {
    const layer = document.getElementById('spriteLayer');
    if (!layer) return;
    layer.innerHTML = '';

    const sprites = [
        // Space invaders
        { char: '👾', type: 'invader', count: 6 },
        // Rockets
        { char: '🚀', type: 'rocket', count: 3 },
        // Asteroids
        { char: '☄', type: 'asteroid', count: 4 },
        // UFOs
        { char: '🛸', type: 'ufo', count: 2 },
        // Stars / powerups
        { char: '⭐', type: 'rocket', count: 3 },
        // Pixel mushroom
        { char: '🍄', type: 'invader', count: 2 },
        // Game controllers
        { char: '🎮', type: 'ufo', count: 2 },
        // Coins
        { char: '🪙', type: 'invader', count: 4 },
    ];

    // Size distribution: ~10% huge, ~20% big, ~40% medium, ~30% small
    const sizeClasses = ['size-huge','size-huge','size-big','size-big','size-big','size-big','size-med','size-med','size-med','size-med','size-med','size-med','size-med','size-med','size-sm','size-sm','size-sm','size-sm','size-sm','size-sm'];

    sprites.forEach(s => {
        for (let i = 0; i < s.count; i++) {
            const el = document.createElement('div');
            const sizeClass = sizeClasses[Math.floor(Math.random() * sizeClasses.length)];
            el.className = `space-sprite ${s.type} ${sizeClass}`;
            el.textContent = s.char;
            el.style.left = `${5 + Math.random() * 90}%`;
            el.style.top = `${Math.random() * 95}%`;
            el.style.animationDelay = `${Math.random() * 5}s`;
            el.style.animationDuration = `${3 + Math.random() * 5}s`;
            layer.appendChild(el);
        }
    });
}

// ===== PARALLAX SCROLL =====
let scrollY = 0;
let targetScrollY = 0;

function smoothParallax() {
    scrollY += (targetScrollY - scrollY) * 0.12;

    document.querySelectorAll('.star-layer').forEach(layer => {
        const speed = parseFloat(layer.dataset.speed) || 0;
        layer.style.transform = `translateY(${scrollY * speed * -0.5}px)`;
    });

    // Sprite layer parallax
    const spriteLayer = document.getElementById('spriteLayer');
    if (spriteLayer) {
        const speed = parseFloat(spriteLayer.dataset.speed) || 0.25;
        spriteLayer.style.transform = `translateY(${scrollY * speed * -0.4}px)`;
    }

    // Nebula parallax
    document.querySelectorAll('.nebula').forEach((neb, i) => {
        const speed = 0.05 + i * 0.03;
        neb.style.transform = `translateY(${scrollY * speed * -0.3}px)`;
    });

    // Moon parallax — slow, dreamy movement
    const moon = document.getElementById('pixelMoon');
    if (moon) {
        moon.style.transform = `translateY(${scrollY * 0.15}px)`;
    }

    requestAnimationFrame(smoothParallax);
}

// ===== PIXEL BUBBLE NAV =====
function handleNavScroll() {
    // No-op — old navbar scroll handler replaced
}

// Smooth scroll for bubble links
document.querySelectorAll('.bubble-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.querySelector(link.getAttribute('href'));
        if (target) target.scrollIntoView({ behavior: 'smooth' });
        playClickSound();
    });
    link.addEventListener('mouseenter', playHoverSound);
});

// ===== TYPEWRITER =====
const phrases = [
    'LEVEL UP YOUR ENTREPRENEURIAL GAME',
    'WHERE STARTUPS BEGIN THEIR QUEST',
    'APRIL 2026 · BITS PILANI',
    'THE ULTIMATE STARTUP ARENA',
    'PRESS START TO BEGIN YOUR JOURNEY'
];
let phraseIndex = 0, charIndex = 0, isDeleting = false;
const typewriterEl = document.getElementById('typewriter');

function typewrite() {
    if (!typewriterEl) return;
    const current = phrases[phraseIndex];
    if (isDeleting) { charIndex--; } else { charIndex++; }
    typewriterEl.textContent = current.substring(0, charIndex);

    let speed = isDeleting ? 25 : 55;
    if (!isDeleting && charIndex === current.length) { speed = 2500; isDeleting = true; }
    else if (isDeleting && charIndex === 0) { isDeleting = false; phraseIndex = (phraseIndex + 1) % phrases.length; speed = 600; }
    setTimeout(typewrite, speed);
}

// ===== COUNTER ANIMATION =====
function animateCounters() {
    document.querySelectorAll('.stat-number').forEach(counter => {
        if (counter.dataset.animated) return;
        const target = parseInt(counter.dataset.target);
        const duration = 2500;
        const start = performance.now();
        function update(now) {
            const p = Math.min((now - start) / duration, 1);
            const eased = 1 - (1 - p) * (1 - p);
            counter.textContent = Math.floor(eased * target);
            if (p < 1) requestAnimationFrame(update);
            else { counter.textContent = target; counter.dataset.animated = 'true'; }
        }
        requestAnimationFrame(update);
    });
}

// ===== SCROLL REVEAL with direction-aware event cards =====
const revealedSet = new WeakSet();

function revealOnScroll() {
    const wh = window.innerHeight;

    // Standard cards/frames
    document.querySelectorAll('.pixel-card:not(.event-card), .pixel-frame').forEach((el, i) => {
        if (revealedSet.has(el)) return;
        if (el.getBoundingClientRect().top < wh * 0.85) {
            setTimeout(() => el.classList.add('visible'), i * 80);
            revealedSet.add(el);
        }
    });

    // Event cards (treasure chests) — staggered entrance
    document.querySelectorAll('.event-card').forEach((el, i) => {
        if (revealedSet.has(el)) return;
        if (el.getBoundingClientRect().top < wh * 0.88) {
            const delay = i * 200;
            setTimeout(() => {
                el.classList.add('visible');
            }, delay);
            revealedSet.add(el);
        }
    });

    // Mobile retro cards — staggered entrance
    document.querySelectorAll('.retro-card').forEach((el, i) => {
        if (revealedSet.has(el)) return;
        if (el.getBoundingClientRect().top < wh * 0.88) {
            setTimeout(() => el.classList.add('visible'), i * 150);
            revealedSet.add(el);
        }
    });

    // XP bar
    const xpBar = document.querySelector('.xp-bar');
    if (xpBar && xpBar.getBoundingClientRect().top < wh * 0.9) xpBar.classList.add('animated');

    // Counters
    const stats = document.querySelector('.hero-stats');
    if (stats && stats.getBoundingClientRect().top < wh * 0.9) animateCounters();
}

// ===== ACTIVE NAV (bubble nav) =====
function updateActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    const bubbleLinks = document.querySelectorAll('.bubble-link');
    let current = '';
    sections.forEach(section => {
        if (window.scrollY >= section.offsetTop - 200) current = section.getAttribute('id');
    });
    bubbleLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
}

// ===== QUESTION BLOCKS =====
document.querySelectorAll('.q-block').forEach(block => {
    block.addEventListener('click', () => {
        if (block.classList.contains('hit')) return;
        block.classList.add('hit');
        playClickSound();
        const rect = block.getBoundingClientRect();
        showScorePopup(rect.left + rect.width / 2, rect.top, '+100');
        setTimeout(() => { block.classList.remove('hit'); block.textContent = '?'; }, 2500);
    });
});

// ===== SCORE POPUP =====
function showScorePopup(x, y, text) {
    const popup = document.createElement('div');
    popup.className = 'score-popup';
    popup.textContent = text;
    popup.style.left = `${x}px`;
    popup.style.top = `${y}px`;
    document.getElementById('scorePopups').appendChild(popup);
    setTimeout(() => popup.remove(), 1000);
}

// Register buttons
document.querySelectorAll('.btn-register').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        const rect = btn.getBoundingClientRect();
        showScorePopup(rect.left + rect.width / 2, rect.top, 'QUEST ACCEPTED!');
    });
});

// ===== 8-BIT AUDIO =====
const AudioCtx = window.AudioContext || window.webkitAudioContext;
let audioCtx = null, audioEnabled = false;

function initAudio() { if (!audioCtx) audioCtx = new AudioCtx(); }

function playBeep(freq = 440, duration = 0.08, type = 'square') {
    if (!audioEnabled || !audioCtx) return;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type; osc.frequency.value = freq;
    gain.gain.value = 0.04;
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
    osc.connect(gain); gain.connect(audioCtx.destination);
    osc.start(); osc.stop(audioCtx.currentTime + duration);
}

function playHoverSound() { playBeep(880, 0.04); }
function playClickSound() { playBeep(660, 0.05); setTimeout(() => playBeep(880, 0.05), 50); }

const audioToggle = document.getElementById('audioToggle');
audioToggle.addEventListener('click', () => {
    initAudio();
    audioEnabled = !audioEnabled;
    audioToggle.querySelector('span').textContent = audioEnabled ? '🔊' : '🔇';
    if (audioEnabled) { playBeep(988, 0.08); setTimeout(() => playBeep(1319, 0.12), 80); }
});

document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.btn, .bubble-link, .social-link, .q-block, .retro-card-btn').forEach(el => {
        el.addEventListener('mouseenter', playHoverSound);
        el.addEventListener('click', playClickSound);
    });
});

// ===== CURSOR TRAIL =====
let lastTrailTime = 0;
function createTrail(e) {
    const now = Date.now();
    if (now - lastTrailTime < 80) return;
    lastTrailTime = now;
    const trail = document.createElement('div');
    const colors = ['#4398cd', '#d82d17', '#47a639', '#edcb1f'];
    const color = colors[Math.floor(Math.random() * colors.length)];
    trail.style.cssText = `position:fixed;left:${e.clientX}px;top:${e.clientY}px;width:3px;height:3px;background:${color};pointer-events:none;z-index:9998;border-radius:50%;opacity:0.5;`;
    document.body.appendChild(trail);
    requestAnimationFrame(() => { trail.style.transition = 'opacity 0.4s, transform 0.4s'; trail.style.opacity = '0'; trail.style.transform = 'scale(0)'; });
    setTimeout(() => trail.remove(), 450);
}

// ===== KONAMI CODE =====
const konamiCode = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
let konamiIndex = 0;
document.addEventListener('keydown', (e) => {
    if (e.key === konamiCode[konamiIndex]) { konamiIndex++; if (konamiIndex === konamiCode.length) { konamiIndex = 0; activateEasterEgg(); } } else { konamiIndex = 0; }
});

function activateEasterEgg() {
    initAudio(); audioEnabled = true;
    const emojis = ['👾','🛸','🚀','⭐','🍄','🪙','🎮','ᗣ'];
    for (let i = 0; i < 30; i++) {
        setTimeout(() => {
            const el = document.createElement('div');
            el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
            el.style.cssText = `position:fixed;left:${Math.random()*window.innerWidth}px;top:${window.innerHeight+20}px;font-size:${1.5+Math.random()*2}rem;z-index:10000;pointer-events:none;transition:top 4s cubic-bezier(0.2,0,0.5,1);opacity:0.7;`;
            document.body.appendChild(el);
            requestAnimationFrame(() => { el.style.top = '-60px'; });
            setTimeout(() => el.remove(), 4500);
        }, i * 100);
    }
    [523,659,784,1047,1319].forEach((n,i) => setTimeout(() => playBeep(n, 0.15, 'square'), i*100));
    const ach = document.createElement('div');
    ach.style.cssText = `position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);font-family:'Press Start 2P',cursive;font-size:0.9rem;color:#fff;background:rgba(0,0,0,0.95);border:1px solid #333;padding:2rem 3rem;z-index:10001;text-align:center;line-height:2.5;`;
    ach.innerHTML = '🏆 ACHIEVEMENT UNLOCKED!<br><span style="font-size:0.5rem;color:#666;">30 EXTRA LIVES GAINED</span>';
    document.body.appendChild(ach);
    setTimeout(() => { ach.style.transition = 'opacity 0.5s'; ach.style.opacity = '0'; setTimeout(() => ach.remove(), 500); }, 3500);
}

// ===== DOT GRID SHIMMER =====
function shimmerDotGrid() {
    const dotGrid = document.querySelector('.dot-grid');
    if (!dotGrid) return;
    const colors = ['rgba(67,152,205,0.08)','rgba(216,45,23,0.08)','rgba(71,166,57,0.08)','rgba(237,203,31,0.08)'];
    let ci = 0;
    setInterval(() => {
        ci = (ci + 1) % colors.length;
        const x = Math.floor(Math.random() * 24), y = Math.floor(Math.random() * 24);
        dotGrid.style.backgroundImage = `radial-gradient(circle, ${colors[ci]} 1px, transparent 1px)`;
        dotGrid.style.backgroundPosition = `${x}px ${y}px`;
    }, 900);
}

// ===== SECTION BACKGROUND PARALLAX =====
// Each section's decorative elements shift slightly on scroll for depth
function sectionParallax() {
    const sy = window.scrollY;

    // Maze lines shift
    document.querySelectorAll('.maze-line').forEach((line, i) => {
        const offset = (sy * 0.02 * (i % 3 + 1));
        line.style.transform = `translateY(${-offset}px)`;
    });

    // Tetris blocks slight horizontal drift
    document.querySelectorAll('.tetris-block').forEach((block, i) => {
        const offset = Math.sin(sy * 0.003 + i) * 5;
        block.style.marginLeft = `${offset}px`;
    });

    // RPG sprites gentle sway
    document.querySelectorAll('.rpg-sprite').forEach((sprite, i) => {
        const offset = Math.sin(sy * 0.002 + i * 0.5) * 8;
        sprite.style.transform = `translateY(${offset}px)`;
    });
}

// ===== ADD ENTRANCE ANIMATION STYLES FOR EVENT CARDS =====
function addEventCardStyles() {
    if (document.getElementById('event-enter-style')) return;
    const style = document.createElement('style');
    style.id = 'event-enter-style';
    style.textContent = `
        .event-card {
            opacity: 0;
            transform: translateY(40px) scale(0.95);
            transition: opacity 0.7s cubic-bezier(0.2,0,0.5,1), transform 0.7s cubic-bezier(0.2,0,0.5,1);
        }
        .event-card.visible {
            opacity: 1;
            transform: translateY(0) scale(1);
        }
    `;
    document.head.appendChild(style);
}

// ===== EVENT LISTENERS =====
window.addEventListener('scroll', () => {
    targetScrollY = window.scrollY;
    handleNavScroll();
    revealOnScroll();
    updateActiveNav();
    sectionParallax();
}, { passive: true });

document.addEventListener('mousemove', createTrail);

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
    createStarField();
    createSprites();
    addEventCardStyles();
    smoothParallax();
    shimmerDotGrid();
    revealOnScroll();
    typewrite();
    setTimeout(animateCounters, 600);
});

window.addEventListener('resize', () => { createStarField(); createSprites(); });

// ===== ARCADE CAROUSEL (removable — delete this block to revert) =====
(function initArcadeCarousel() {
    const slides = document.querySelectorAll('.arcade-event-slide');
    const prevBtn = document.getElementById('arcadePrev');
    const nextBtn = document.getElementById('arcadeNext');
    const counter = document.getElementById('arcadeCounter');
    if (!slides.length || !prevBtn || !nextBtn) return;

    let current = 0;
    const total = slides.length;

    function showSlide(index, direction) {
        slides[current].classList.remove('active', 'slide-in-left', 'slide-in-right');
        current = (index + total) % total;
        const slide = slides[current];
        slide.classList.remove('slide-in-left', 'slide-in-right');
        slide.classList.add(direction === 'next' ? 'slide-in-right' : 'slide-in-left');
        // Force reflow for transition
        void slide.offsetWidth;
        slide.classList.add('active');
        if (counter) counter.textContent = `${current + 1} / ${total}`;
    }

    prevBtn.addEventListener('click', () => {
        showSlide(current - 1, 'prev');
        playClickSound();
    });

    nextBtn.addEventListener('click', () => {
        showSlide(current + 1, 'next');
        playClickSound();
    });

    // Keyboard support
    document.addEventListener('keydown', (e) => {
        const carousel = document.getElementById('arcadeCarousel');
        if (!carousel) return;
        const rect = carousel.getBoundingClientRect();
        const inView = rect.top < window.innerHeight && rect.bottom > 0;
        if (!inView) return;
        if (e.key === 'ArrowLeft') { showSlide(current - 1, 'prev'); playClickSound(); }
        if (e.key === 'ArrowRight') { showSlide(current + 1, 'next'); playClickSound(); }
    });

    // Hover sounds on buttons
    [prevBtn, nextBtn].forEach(btn => {
        btn.addEventListener('mouseenter', playHoverSound);
    });

    // Register buttons inside arcade slides
    document.querySelectorAll('.arcade-register-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const rect = btn.getBoundingClientRect();
            showScorePopup(rect.left + rect.width / 2, rect.top, 'QUEST ACCEPTED!');
            playClickSound();
        });
        btn.addEventListener('mouseenter', playHoverSound);
    });

    // Touch swipe support for mobile
    let touchStartX = 0;
    const screenEl = document.getElementById('arcadeScreen');
    if (screenEl) {
        screenEl.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });
        screenEl.addEventListener('touchend', (e) => {
            const diff = e.changedTouches[0].screenX - touchStartX;
            if (Math.abs(diff) > 50) {
                if (diff < 0) { showSlide(current + 1, 'next'); }
                else { showSlide(current - 1, 'prev'); }
                playClickSound();
            }
        }, { passive: true });
    }
})();
// ===== END ARCADE CAROUSEL =====
