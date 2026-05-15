/* ===== 粒子系统 ===== */
const CONFIG = {
    count: 70, minSize: 0.4, maxSize: 1.8, connectDist: 80, mouseRadius: 140,
    repel: 0.03, friction: 0.992, pulse: true, lines: true,
    colors: { p: [0,200,150], s: [0,153,122], bg: '#030806' }
};
const canvas = document.getElementById('particleCanvas');
const ctx = canvas.getContext('2d');
let W, H, particles = [], mouse = { x: null, y: null }, phase = 0;

function resize() { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; }
resize();
window.addEventListener('resize', () => { resize(); init(); });

class P {
    constructor() {
        this.x = Math.random() * W; this.y = Math.random() * H;
        this.vx = (Math.random() - 0.5) * 0.35; this.vy = (Math.random() - 0.5) * 0.35;
        this.base = Math.random() * (CONFIG.maxSize - CONFIG.minSize) + CONFIG.minSize;
        this.size = this.base; this.off = Math.random() * Math.PI * 2;
    }
    update() {
        if (mouse.x !== null) {
            let dx = this.x - mouse.x, dy = this.y - mouse.y, d = Math.sqrt(dx*dx + dy*dy);
            if (d < CONFIG.mouseRadius) {
                let f = (CONFIG.mouseRadius - d) / CONFIG.mouseRadius;
                let a = Math.atan2(dy, dx);
                this.vx += Math.cos(a) * f * CONFIG.repel;
                this.vy += Math.sin(a) * f * CONFIG.repel;
                this.size = this.base * (1 + f * 1.3);
            } else { this.size += (this.base - this.size) * 0.08; }
        }
        this.x += this.vx; this.y += this.vy;
        this.vx *= CONFIG.friction; this.vy *= CONFIG.friction;
        if (this.x < -50) this.x = W + 50; if (this.x > W + 50) this.x = -50;
        if (this.y < -50) this.y = H + 50; if (this.y > H + 50) this.y = -50;
        if (CONFIG.pulse) this.size = this.base * (1 + Math.sin(phase + this.off) * 0.2);
    }
    draw() {
        let c = CONFIG.colors, m = (Math.sin(phase + this.off) + 1) / 2;
        let r = Math.round(c.p[0] * (1-m) + c.s[0] * m);
        let g = Math.round(c.p[1] * (1-m) + c.s[1] * m);
        let b = Math.round(c.p[2] * (1-m) + c.s[2] * m);
        let glow = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.size * 4);
        glow.addColorStop(0, `rgba(${r},${g},${b},0.55)`);
        glow.addColorStop(0.4, `rgba(${r},${g},${b},0.1)`);
        glow.addColorStop(1, `rgba(${r},${g},${b},0)`);
        ctx.beginPath(); ctx.arc(this.x, this.y, this.size * 4, 0, Math.PI * 2);
        ctx.fillStyle = glow; ctx.fill();
        ctx.beginPath(); ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${r},${g},${b},1)`; ctx.fill();
    }
}
function init() {
    particles = []; let n = window.innerWidth < 768 ? 30 : CONFIG.count;
    for (let i = 0; i < n; i++) particles.push(new P());
}
function drawLines() {
    if (!CONFIG.lines) return; let c = CONFIG.colors;
    for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
            let dx = particles[i].x - particles[j].x, dy = particles[i].y - particles[j].y;
            let d = Math.sqrt(dx*dx + dy*dy);
            if (d < CONFIG.connectDist) {
                ctx.beginPath();
                ctx.moveTo(particles[i].x, particles[i].y);
                ctx.lineTo(particles[j].x, particles[j].y);
                ctx.strokeStyle = `rgba(${c.p[0]},${c.p[1]},${c.p[2]},${(1 - d / CONFIG.connectDist) * 0.2})`;
                ctx.lineWidth = 0.4; ctx.stroke();
            }
        }
    }
}
function drawMouseLines() {
    if (mouse.x === null) return; let c = CONFIG.colors;
    particles.forEach(p => {
        let dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.sqrt(dx*dx + dy*dy);
        if (d < CONFIG.mouseRadius) {
            ctx.beginPath(); ctx.moveTo(mouse.x, mouse.y); ctx.lineTo(p.x, p.y);
            ctx.strokeStyle = `rgba(${c.p[0]},${c.p[1]},${c.p[2]},${(1 - d / CONFIG.mouseRadius) * 0.35})`;
            ctx.lineWidth = 0.5; ctx.stroke();
        }
    });
}
function animate() {
    ctx.fillStyle = CONFIG.colors.bg; ctx.fillRect(0, 0, W, H);
    phase += 0.01; drawLines(); drawMouseLines();
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(animate);
}

/* ===== 事件监听 ===== */
document.addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });
document.addEventListener('mouseleave', () => { mouse.x = null; mouse.y = null; });
document.addEventListener('touchmove', e => { mouse.x = e.touches[0].clientX; mouse.y = e.touches[0].clientY; }, { passive: true });
document.addEventListener('touchend', () => { mouse.x = null; mouse.y = null; });

/* ===== 导航 ===== */
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
window.addEventListener('scroll', () => navbar.classList.toggle('scrolled', window.scrollY > 60));
navToggle.addEventListener('click', () => { navToggle.classList.toggle('active'); navLinks.classList.toggle('active'); });
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    setTimeout(() => { navToggle.classList.remove('active'); navLinks.classList.remove('active'); }, 150);
}));

/* ===== Hero轮播 ===== */
const slides = document.querySelectorAll('.hero-slide');
const dots = document.querySelectorAll('.hero-dots .dot');
let curSlide = 0;
function showSlide(n) {
    slides.forEach((s, i) => s.classList.toggle('active', i === n));
    dots.forEach((d, i) => d.classList.toggle('active', i === n));
    curSlide = n;
}
dots.forEach(d => d.addEventListener('click', () => showSlide(+d.dataset.slide)));
setInterval(() => showSlide((curSlide + 1) % slides.length), 6000);

/* ===== About图片轮播 ===== */
const photos = document.querySelectorAll('.about-img-main img');
const photoDots = document.querySelectorAll('.img-dot');
let curPhoto = 0;
function showPhoto(n) {
    photos.forEach((p, i) => p.classList.toggle('active', i === n));
    photoDots.forEach((d, i) => d.classList.toggle('active', i === n));
    curPhoto = n;
}
photoDots.forEach(d => d.addEventListener('click', () => showPhoto(+d.dataset.i)));
setInterval(() => showPhoto((curPhoto + 1) % photos.length), 4500);

/* ===== 视频播放 ===== */
const videoPlayBtn = document.getElementById('videoPlayBtn');
const promoVideo = document.getElementById('promoVideo');
if (videoPlayBtn && promoVideo) {
    videoPlayBtn.addEventListener('click', () => {
        promoVideo.classList.add('show');
        promoVideo.controls = true;
        promoVideo.play();
        videoPlayBtn.style.display = 'none';
    });
    promoVideo.addEventListener('ended', () => {
        promoVideo.classList.remove('show');
        promoVideo.controls = false;
        videoPlayBtn.style.display = 'flex';
    });
}

/* ===== 滚动动画 ===== */
function reveal() {
    document.querySelectorAll('.reveal').forEach(el => {
        if (el.getBoundingClientRect().top < window.innerHeight - 90) el.classList.add('active');
    });
}
window.addEventListener('scroll', reveal);

/* ===== 回到顶部 ===== */
const backToTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => backToTop.classList.toggle('visible', window.scrollY > 500));
backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* ===== 导航高亮 ===== */
function highlightNav() {
    const sections = document.querySelectorAll('.section, .hero-section, .video-section, .data-bar');
    const anchors = navLinks.querySelectorAll('a:not(.nav-btn)');
    let cur = '';
    sections.forEach(s => { if (window.scrollY >= s.offsetTop - 140) cur = s.id; });
    anchors.forEach(a => { a.style.color = ''; if (a.getAttribute('href') === `#${cur}`) a.style.color = '#00c896'; });
}
window.addEventListener('scroll', highlightNav);

/* ===== 表单 ===== */
document.getElementById('contactForm').addEventListener('submit', e => {
    e.preventDefault();
    const btn = e.target.querySelector('button'); const orig = btn.textContent;
    btn.textContent = '提交成功！';
    btn.style.background = 'linear-gradient(135deg, #00e6a8, #00c896)';
    setTimeout(() => { btn.textContent = orig; btn.style.background = ''; e.target.reset(); }, 2500);
});

/* ===== 启动 ===== */
init(); animate(); reveal();