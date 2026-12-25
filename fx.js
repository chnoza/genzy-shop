(()=>{
const calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
const make = (cls, html="") => {
  const d = document.createElement("div");
  d.className = cls;
  d.innerHTML = html;
  return d;
};

// Y2K Opening Boot Screen
// To use your own logo image, replace the <svg>...</svg> below with:
// <img class="bootStar" src="images/logo.png" alt="GENZY">
if (!calm) {
  const boot = make("boot", `
    <div class="bootLogoWrap">
      <svg class="bootStar" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M50 0L58 42L100 50L58 58L50 100L42 58L0 50L42 42L50 0Z" fill="url(#chromeGrad)"/>
        <defs>
          <linearGradient id="chromeGrad" x1="0" y1="0" x2="100" y2="100">
            <stop offset="0%" stop-color="#FFFFFF"/>
            <stop offset="50%" stop-color="#B5B5B5"/>
            <stop offset="100%" stop-color="#B51225"/>
          </linearGradient>
        </defs>
      </svg>
      <div class="bootTitle">GENZY SHOP</div>
      <div class="bootSub">SYSTEM READY // Y2K MODE</div>
    </div>
    <i></i>
  `);
  document.body.append(boot);
  setTimeout(() => boot.remove(), 2500);
}

// Click sparks & "ITEM GET! +1" pop
addEventListener("click", e => {
  const add = e.target.closest("[data-add]");
  if (add && document.querySelector("#detail .sizes .active")) {
    setTimeout(() => document.querySelector("#drawer h2")?.after(make("got", "ITEM GET! +1")));
  }
  if (calm || !e.clientX) return;
  const host = e.target.closest("dialog[open]") || document.body;
  for (let i = 0; i < 8; i++) {
    const s = make("spark");
    s.style.cssText = `left:${e.clientX}px;top:${e.clientY}px;--a:${i * 45}deg`;
    host.append(s);
    setTimeout(() => s.remove(), 450);
  }
}, true);

if (calm) return;

// 3D tilt on product cards
const grid = document.getElementById("products");
if (grid) {
  grid.addEventListener("pointermove", e => {
    const c = e.target.closest(".product");
    if (!c || e.pointerType !== "mouse") return;
    const r = c.getBoundingClientRect();
    c.style.transform = `perspective(700px) rotateY(${((e.clientX - r.x) / r.width - 0.5) * 10}deg) rotateX(${(0.5 - (e.clientY - r.y) / r.height) * 8}deg)`;
  });
  grid.addEventListener("pointerout", e => {
    const c = e.target.closest(".product");
    if (c && !c.contains(e.relatedTarget)) c.style.transform = "";
  });
}
})();

// Scroll XP bar & heading hit animation
(()=>{
const bar = document.createElement("div");
bar.className = "xp";
document.body.append(bar);
addEventListener("scroll", () => {
  bar.style.transform = `scaleX(${scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)})`;
}, { passive: true });
const io = new IntersectionObserver(es => es.forEach(x => x.target.classList.toggle("in-view", x.isIntersecting)));
document.querySelectorAll("main h2").forEach(h => io.observe(h));
})();

// Hero product showcase
// === FUN Y2K HERO POP-UP STACK ===
const hv = document.querySelector(".heroVisual");
if (hv) {
  hv.innerHTML = `
    <div class="y2k-stack">
      <div class="y2k-win win-back">
        <div class="y2k-bar"><span>NO_RULES.SYS</span><i>×</i></div>
        <div class="y2k-body mono">
          <span>> LOADING STYLE...</span>
          <span class="red">> 100% GENZY</span>
          <span>> ALGERIA // DROP 01</span>
        </div>
      </div>

      <div class="y2k-win win-main">
        <div class="y2k-bar"><span>DROP_01.EXE</span><i>_ □ ×</i></div>
        <div class="y2k-body center">
          <svg class="heroStar" viewBox="0 0 100 100" fill="none">
            <path d="M50 0L58 42L100 50L58 58L50 100L42 58L0 50L42 42L50 0Z" fill="url(#heroChrome)"/>
            <defs>
              <linearGradient id="heroChrome" x1="0" y1="0" x2="100" y2="100">
                <stop offset="0%" stop-color="#ffffff"/>
                <stop offset="50%" stop-color="#b5b5b5"/>
                <stop offset="100%" stop-color="#B51225"/>
              </linearGradient>
            </defs>
          </svg>
          <div class="y2k-tag">NEW SEASON // Y2K</div>
          <div class="y2k-eq" aria-hidden="true">
            <span></span><span></span><span></span><span></span><span></span><span></span>
          </div>
          <a href="#shop" class="y2k-btn">OPEN DROP ↗</a>
        </div>
      </div>

      <div class="y2k-sticker">✦ 2026</div>
    </div>
  `;
}