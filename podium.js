/* jonb.be: de stijl "Podium" (antraciet met blauw, paars en rood). Wordt gedeeld door Draaitafel en Jukebox.
   Dit bestand maakt het bewegende decor (bollen, lijnen, grote letters), de overgang tussen schermen en de vonken bij een tik.
   Alles staat enkel aan als <html data-theme="podium">. De kleuren en vormen van de schermen zelf staan in de pagina's.
   Letter: Josefin Sans (SIL Open Font License), zelf gehost zodat ze meteen klaarstaat. */
(function () {
  'use strict';
  const D = document, H = D.documentElement, W = window;
  const src = (D.currentScript && D.currentScript.src) || location.href;
  const url = (f) => new URL(f, src).href;
  const T = ':root[data-theme=podium] ';
  const css = `
@font-face{font-family:'Josefin Sans';font-weight:100 700;font-display:swap;src:url(${url('josefin.woff2')}) format('woff2');ascent-override:86%;descent-override:16%;line-gap-override:0%;unicode-range:U+0000-00A8,U+00AA-00AD,U+00AF-00D6,U+00D8-00F6,U+00F8-00FF,U+0131,U+0152-0153,U+02BC,U+02C6,U+02DA,U+02DC,U+2013-2014,U+2018-201E,U+2022,U+2026,U+2039-203A,U+20AC}
@font-face{font-family:'Josefin Sans';font-weight:100 700;font-display:swap;src:url(${url('josefin-ext.woff2')}) format('woff2');ascent-override:86%;descent-override:16%;line-gap-override:0%;unicode-range:U+0100-0130,U+0132-0151,U+0154-024F,U+1E00-1E9F,U+20A0-20AB}
:root[data-theme=podium]{--p1:#4f8bff;--p2:#8a3ffc;--p3:#ff2d50;--gr:linear-gradient(100deg,#4f8bff,#8a3ffc 48%,#ff2d50);--ph:'Josefin Sans',system-ui,sans-serif}
#pod,#pwipe{position:fixed;inset:0;overflow:hidden;pointer-events:none;display:none}
#pod{z-index:-1;background:radial-gradient(120% 90% at 50% 35%,#2b2c31 0,#1c1d20 55%,#121315 100%);--px:0;--py:0;--bt:0}
#pwipe{z-index:44}
${T}#pod{display:block}${T}#pwipe.go{display:block}
#pod>*{position:absolute}
/* zachte gloed in de hoeken */
#pod .g{width:90vmin;height:90vmin;border-radius:50%;opacity:calc(.55 + var(--bt)*.45)}
#pod .g1{left:-38vmin;top:-40vmin;background:radial-gradient(closest-side,rgba(79,139,255,.42),transparent)}
#pod .g2{right:-34vmin;top:-44vmin;background:radial-gradient(closest-side,rgba(138,63,252,.5),transparent)}
#pod .g3{right:-30vmin;bottom:-46vmin;background:radial-gradient(closest-side,rgba(255,45,80,.42),transparent)}
/* grote letters die traag voorbijschuiven */
#pod .w{left:0;white-space:nowrap;font:700 34vmin/1 'Josefin Sans',sans-serif;letter-spacing:.02em;color:transparent;-webkit-text-stroke:.22vmin rgba(255,255,255,.07);text-transform:uppercase}
#pod .w span{display:inline-block;animation:pwords 90s linear infinite}
#pod .w1{top:4%}#pod .w2{bottom:-2%}#pod .w2 span{animation-direction:reverse;animation-duration:120s}
@keyframes pwords{to{transform:translateX(-50%)}}
/* dunne schuine lijnen met een ring op het einde */
#pod .l{height:.3vmin;width:62vmax;background:var(--gr);opacity:.55;transform:rotate(-34deg);transform-origin:0 50%}
#pod .l::after{content:'';position:absolute;right:-3vmin;top:50%;width:3vmin;height:3vmin;margin-top:-1.5vmin;border-radius:50%;border:.45vmin solid #ff2d50;box-sizing:border-box}
#pod .l i{position:absolute;top:50%;left:0;width:9vmin;height:.7vmin;margin-top:-.35vmin;border-radius:1vmin;background:#fff;opacity:.85;animation:pspark 7s ease-in-out infinite}
#pod .l1{left:-14vmax;bottom:12%}#pod .l2{right:-34vmax;top:62%;opacity:.35}#pod .l2 i{animation-delay:-3.4s}
@keyframes pspark{0%{transform:translateX(0) scaleX(.2);opacity:0}15%{opacity:.9}60%,100%{transform:translateX(56vmax) scaleX(1);opacity:0}}
/* bollen: glanzend verloop of donker rubber */
#pod .b{width:var(--s);height:var(--s);transform:translate3d(calc(var(--px)*var(--d)*1vmin),calc(var(--py)*var(--d)*1vmin),0);transition:transform .5s cubic-bezier(.2,.9,.3,1)}
#pod .b u{display:block;width:100%;height:100%;animation:pfloat var(--t) ease-in-out infinite alternate}
#pod .b i{display:block;width:100%;height:100%;border-radius:50%;transform:scale(calc(1 + var(--bt)*.16));background:radial-gradient(circle at 30% 24%,#c3d6ff 0,#5f8dff 20%,#7a45fb 52%,#e52b7c 82%,#ff2d50 100%);box-shadow:0 1.6vmin 4vmin rgba(0,0,0,.45)}
#pod .b.r i{background:radial-gradient(circle at 30% 24%,#ffd0d8 0,#ff5a74 22%,#d42a8f 58%,#6a33e8 100%)}
#pod .b.k i{background:radial-gradient(circle at 32% 26%,#4a4c54 0,#2a2b30 34%,#17181b 74%);box-shadow:0 2vmin 4vmin rgba(0,0,0,.55),inset 0 0 0 .12vmin rgba(255,255,255,.05)}
#pod .b.o i{background:none;box-shadow:none;border:1vmin solid transparent;background:conic-gradient(from 20deg,#4f8bff,#8a3ffc,#ff2d50,#4f8bff);-webkit-mask:radial-gradient(closest-side,transparent 78%,#000 80%);mask:radial-gradient(closest-side,transparent 78%,#000 80%)}
#pod .b.kick u{animation:pkick .9s cubic-bezier(.2,.8,.3,1)}
@keyframes pfloat{from{transform:translate3d(-1.2vmin,2vmin,0)}to{transform:translate3d(1.6vmin,-2.6vmin,0) rotate(24deg)}}
@keyframes pkick{0%{transform:none}30%{transform:translate3d(var(--kx,3vmin),-15vmin,0) scale(1.18,.92) rotate(120deg)}62%{transform:translate3d(0,0,0) scale(.88,1.1) rotate(240deg)}80%{transform:translate3d(0,-3.4vmin,0) rotate(310deg)}100%{transform:none}}
/* overgang tussen schermen: drie schuine banen */
#pwipe i{position:absolute;top:-10%;height:120%;left:-46vw;width:30vw;transform:translate3d(0,0,0) skewX(-18deg);background:var(--p1)}
#pwipe i:nth-child(2){background:var(--p2);left:-72vw}#pwipe i:nth-child(3){background:var(--p3);left:-98vw}#pwipe i:nth-child(4){background:#17181b;width:64vw;left:-158vw}
#pwipe.go i{animation:pwipe .8s cubic-bezier(.5,.05,.4,1) both}
@keyframes pwipe{to{transform:translate3d(285vw,0,0) skewX(-18deg)}}
/* vonken bij een tik */
.ptap{position:fixed;width:0;height:0;z-index:99;pointer-events:none}
.ptap b{position:absolute;left:-22px;top:-22px;width:44px;height:44px;border-radius:50%;border:4px solid var(--p2);animation:ptapr .5s ease-out both}
.ptap i{position:absolute;left:-4px;top:-4px;width:8px;height:8px;border-radius:50%;animation:ptaps .55s cubic-bezier(.1,.7,.3,1) both}
@keyframes ptapr{from{transform:scale(.2);opacity:1}to{transform:scale(2);opacity:0}}
@keyframes ptaps{to{transform:translate(var(--x),var(--y)) scale(.1);opacity:0}}
@media (prefers-reduced-motion:reduce){#pod *,#pwipe,.ptap{animation:none!important;transition:none!important}${T}#pwipe.go,.ptap{display:none}}
`;
  const st = D.createElement('style'); st.id = 'podcss'; st.textContent = css; D.head.appendChild(st);
  const on = () => H.dataset.theme === 'podium';
  const calm = () => { try { return matchMedia('(prefers-reduced-motion:reduce)').matches; } catch (e) { return false; } };
  let pod = null, wipeEl = null, balls = [];
  /* [soort, links %, boven %, grootte vmin, diepte, seconden] */
  const B = [['', 73, 3, 12, 5, 7], ['k', 6, 70, 20, 3, 11], ['r', 99, 31, 7, 7, 6], ['k', 74, 78, 9, 5, 8], ['o', 97, 74, 11, 4, 9], ['', 24, 98, 9, 8, 6.5], ['k', 40, 4, 6, 6, 7.5]];
  function build() {
    if (pod || !D.body) return;
    const words = 'music · beat · remix · volume · encore · '.repeat(2);
    pod = D.createElement('div'); pod.id = 'pod'; pod.setAttribute('aria-hidden', 'true');
    pod.innerHTML = '<div class="g g1"></div><div class="g g2"></div><div class="g g3"></div>' +
      `<div class="w w1"><span>${words}</span></div><div class="w w2"><span>${words}</span></div><div class="l l1"><i></i></div><div class="l l2"><i></i></div>` +
      B.map(([k, x, y, s, d, t]) => `<div class="b ${k}" style="left:calc(${x}% - ${s / 2}vmin);top:calc(${y}% - ${s / 2}vmin);--s:${s}vmin;--d:${d};--t:${t}s"><u><i></i></u></div>`).join('');
    const bg = D.getElementById('bg');
    if (bg && bg.parentNode) bg.parentNode.insertBefore(pod, bg.nextSibling); else D.body.insertBefore(pod, D.body.firstChild);
    balls = Array.from(pod.querySelectorAll('.b'));
    wipeEl = D.createElement('div'); wipeEl.id = 'pwipe'; wipeEl.innerHTML = '<i></i><i></i><i></i><i></i>'; D.body.appendChild(wipeEl);
    /* een verloop dat elke svg op de pagina mag gebruiken (de klok) */
    const s = D.createElement('div'); s.innerHTML = '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><linearGradient id="podgr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff2d50"/><stop offset=".5" stop-color="#8a3ffc"/><stop offset="1" stop-color="#4f8bff"/></linearGradient></defs></svg>'; D.body.appendChild(s.firstChild);
  }
  function wipe() { if (!on() || calm()) return; build(); if (!wipeEl) return; wipeEl.classList.remove('go'); void wipeEl.offsetWidth; wipeEl.classList.add('go'); clearTimeout(wipe.t); wipe.t = setTimeout(() => wipeEl.classList.remove('go'), 950); }
  function kick(n) { if (!on() || !balls.length) return; for (let i = 0; i < (n || 1); i++) { const b = balls[Math.floor(Math.random() * balls.length)]; b.classList.remove('kick'); void b.offsetWidth; b.style.setProperty('--kx', (Math.random() * 14 - 7).toFixed(1) + 'vmin'); b.classList.add('kick'); setTimeout(() => b.classList.remove('kick'), 920); } }
  let lb = -1; function beat(v) { if (!pod || !on()) return; const x = Math.round(v * 20) / 20; if (x !== lb) { lb = x; pod.style.setProperty('--bt', x); } }
  /* de bollen volgen je vinger, je muis of hoe je je gsm kantelt */
  let raf = 0, tx = 0, ty = 0;
  function look(x, y) { tx = Math.max(-1, Math.min(1, x)); ty = Math.max(-1, Math.min(1, y)); if (raf || !on() || !pod) return; raf = requestAnimationFrame(() => { raf = 0; pod.style.setProperty('--px', tx.toFixed(2)); pod.style.setProperty('--py', ty.toFixed(2)); }); }
  D.addEventListener('pointermove', (e) => look(-(e.clientX / innerWidth * 2 - 1), -(e.clientY / innerHeight * 2 - 1)), { passive: true });
  let lt = 0; W.addEventListener('deviceorientation', (e) => { const n = Date.now(); if (e.gamma == null || n - lt < 60) return; lt = n; look(e.gamma / 28, ((e.beta || 0) - 45) / 34); }, { passive: true });
  D.addEventListener('pointerdown', (e) => {
    if (!on() || calm() || !D.body) return; const hit = e.target && e.target.closest && e.target.closest('button,a,summary'); if (hit && hit.disabled) return;
    const c = ['#4f8bff', '#8a3ffc', '#ff2d50', '#fff'], n = hit ? 8 : 0, a0 = Math.random() * 6;
    if (!hit) { kick(1); return; }
    const d = D.createElement('div'); d.className = 'ptap'; d.style.left = e.clientX + 'px'; d.style.top = e.clientY + 'px';
    d.innerHTML = '<b></b>' + Array.from({ length: n }, (_, i) => { const a = a0 + i / n * 6.283, r = 34 + Math.random() * 30; return `<i style="background:${c[i % 4]};--x:${(Math.cos(a) * r).toFixed(0)}px;--y:${(Math.sin(a) * r).toFixed(0)}px"></i>`; }).join('');
    D.body.appendChild(d); setTimeout(() => d.remove(), 620);
  }, { passive: true, capture: true });
  if (D.body) build(); else D.addEventListener('DOMContentLoaded', build);
  W.PODIUM = { on, build, wipe, kick, beat, look };
})();
