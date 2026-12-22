"use strict";
const $ = (id) => document.getElementById(id);
const params = new URLSearchParams(location.search);
const THEMES = {
  gold: { leaf: ["#1f9d63", "#27c47c", "#157347"], glow: "#f6c453", name: "#ffe9a8" },
  pink: { leaf: ["#3aa06b", "#57c98a", "#22744c"], glow: "#ff9ec7", name: "#ffd7ea" },
  ice:  { leaf: ["#2b8a8f", "#3fb8b2", "#1d6366"], glow: "#8fd8ff", name: "#dcf4ff" },
  red:  { leaf: ["#1f9d63", "#27c47c", "#14532d"], glow: "#ff7a6b", name: "#ffd9a8" },
};
const ORNAMENTS = ["#ff5252", "#ffd54f", "#ff8a65", "#ba68c8", "#4fc3f7", "#fff176"];
let themeKey = THEMES[params.get("theme")] ? params.get("theme") : "gold";
document.body.dataset.theme = themeKey;
$("inTheme").value = themeKey;
const toName = (params.get("to") || "").trim().slice(0, 40);
const fromName = (params.get("from") || "").trim().slice(0, 40);
const message = (params.get("msg") || "").trim().slice(0, 280);
const isGift = Boolean(toName || message);
const spiralText = (toName || "Merry Christmas") + "  ✦  ";
if (isGift) {
  $("creator").classList.add("hidden");
  $("giftCard").classList.remove("hidden");
  $("eyebrow").textContent = "A gift for you";
  $("headline").innerHTML = "";
  const em = document.createElement("em");
  em.textContent = toName || "Merry Christmas";
  $("headline").append("Gửi ", em);
  $("subline").textContent = "Một cây thông được thắp sáng riêng cho bạn ✨ Kéo để xoay, chạm để bắn pháo hoa";
  $("letterTo").textContent = toName ? `Gửi ${toName},` : "Gửi bạn,";
  $("letterMsg").textContent = message || "Chúc bạn một mùa Giáng sinh thật ấm áp, an lành và ngập tràn niềm vui bên những người thương yêu. 🎄";
  $("letterFrom").textContent = fromName ? `— ${fromName} —` : "";
  document.title = `🎄 Merry Christmas${toName ? ", " + toName : ""}!`;
}
(function countdown() {
  const el = $("countdown");
  const now = new Date();
  let target = new Date(now.getFullYear(), 11, 25);
  if (now > new Date(now.getFullYear(), 11, 26)) target = new Date(now.getFullYear() + 1, 11, 25);
  function tick() {
    const diff = target - new Date();
    if (diff <= 0) { el.innerHTML = '<span class="done">🎅 Hôm nay là Giáng sinh! Merry Christmas!</span>'; return; }
    const d = Math.floor(diff / 864e5), h = Math.floor(diff / 36e5) % 24, m = Math.floor(diff / 6e4) % 60, s = Math.floor(diff / 1e3) % 60;
    el.innerHTML = [[d, "ngày"], [h, "giờ"], [m, "phút"], [s, "giây"]].map(([v, u]) => `<span class="cell"><b>${String(v).padStart(2, "0")}</b><small>${u}</small></span>`).join("");
  }
  tick(); setInterval(tick, 1000);
})();
const canvas = $("scene"), ctx = canvas.getContext("2d");
let W = 0, H = 0, DPR = 1;
function resize() {
  DPR = Math.min(devicePixelRatio || 1, 2);
  W = innerWidth; H = innerHeight;
  canvas.width = W * DPR; canvas.height = H * DPR;
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
}
addEventListener("resize", resize); resize();
const rand = (a, b) => a + Math.random() * (b - a);
const leaves = [], baubles = [], stars = [], snow = [], sparks = [];
for (let i = 0; i < 1500; i++) {
  const t = Math.pow(Math.random(), 0.72);
  leaves.push({ t, a: t * Math.PI * 14 + rand(-0.5, 0.5), r: rand(0.82, 1), s: rand(0.8, 2.4), tw: rand(0, 6.28) });
}
for (let i = 0; i < 130; i++) {
  const t = rand(0.12, 0.98);
  baubles.push({ t, a: rand(0, 6.28), c: ORNAMENTS[i % ORNAMENTS.length], s: rand(2.4, 4.6), tw: rand(0, 6.28) });
}
for (let i = 0; i < 170; i++) stars.push({ x: Math.random(), y: Math.random() * 0.75, s: rand(0.4, 1.6), tw: rand(0, 6.28) });
for (let i = 0; i < 170; i++) snow.push({ x: Math.random(), y: Math.random(), s: rand(0.8, 3), v: rand(0.0006, 0.0022), drift: rand(0, 6.28) });
let rotY = 0, velY = 0.0045, dragging = false, lastX = 0, moved = 0, burst = 0;
function project(t, angle, radiusScale, cx, topY, treeH, maxR) {
  const r = maxR * t * radiusScale;
  const x3 = Math.sin(angle) * r, z3 = Math.cos(angle) * r;
  const persp = 1 + z3 / (maxR * 4.2);
  return { x: cx + x3 * persp, y: topY + t * treeH, z: z3, persp };
}
function firework(x, y) {
  const colors = [...ORNAMENTS, "#ffffff", THEMES[themeKey].glow];
  for (let i = 0; i < 70; i++) {
    const a = Math.random() * 6.28, sp = rand(0.6, 4.6);
    sparks.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 1, life: 1, c: colors[(Math.random() * colors.length) | 0], s: rand(1, 2.6) });
  }
}
let last = performance.now();
function frame(now) {
  const dt = Math.min(now - last, 50); last = now;
  const theme = THEMES[themeKey];
  ctx.clearRect(0, 0, W, H);
  for (const st of stars) {
    ctx.globalAlpha = 0.35 + 0.6 * Math.abs(Math.sin(now / 900 + st.tw));
    ctx.fillStyle = "#fffbe8";
    ctx.beginPath(); ctx.arc(st.x * W, st.y * H, st.s, 0, 6.28); ctx.fill();
  }
  ctx.globalAlpha = 1;
  const moonX = W * 0.86, moonY = H * 0.13;
  const moonGlow = ctx.createRadialGradient(moonX, moonY, 4, moonX, moonY, 90);
  moonGlow.addColorStop(0, "rgba(255,244,200,.5)"); moonGlow.addColorStop(1, "rgba(255,244,200,0)");
  ctx.fillStyle = moonGlow; ctx.beginPath(); ctx.arc(moonX, moonY, 90, 0, 6.28); ctx.fill();
  ctx.fillStyle = "#fdf3cf"; ctx.beginPath(); ctx.arc(moonX, moonY, 24, 0, 6.28); ctx.fill();
  ctx.fillStyle = "rgba(10,36,34,.9)"; ctx.beginPath(); ctx.arc(moonX + 11, moonY - 6, 20, 0, 6.28); ctx.fill();
  const cx = W / 2;
  const treeH = Math.min(H * 0.52, 560);
  const topY = H * 0.30;
  const maxR = Math.min(W * 0.34, treeH * 0.42);
  const baseY = topY + treeH;
  ctx.fillStyle = "rgba(240,248,255,.92)";
  ctx.beginPath(); ctx.ellipse(cx, baseY + treeH * 0.16, Math.max(W * 0.62, 420), treeH * 0.17, 0, 0, 6.28); ctx.fill();
  ctx.fillStyle = "rgba(190,220,240,.5)";
  ctx.beginPath(); ctx.ellipse(cx, baseY + treeH * 0.13, maxR * 1.25, treeH * 0.055, 0, 0, 6.28); ctx.fill();
  if (!dragging) { rotY += velY * dt / 16.7; velY += (0.0045 - velY) * 0.01; }
  burst = Math.max(0, burst - dt / 900);
  const spread = 1 + Math.sin(Math.min(burst, 1) * Math.PI) * 0.35;
  ctx.fillStyle = "#6b4226";
  ctx.fillRect(cx - 9, baseY - 4, 18, treeH * 0.09);
  const drawLeaves = leaves.map(p => ({ p, q: project(p.t, p.a + rotY, p.r * spread, cx, topY, treeH, maxR) })).sort((a, b) => a.q.z - b.q.z);
  for (const { p, q } of drawLeaves) {
    const tw = 0.65 + 0.35 * Math.sin(now / 500 + p.tw);
    ctx.globalAlpha = (0.35 + 0.65 * ((q.z / maxR) + 1) / 2) * tw;
    ctx.fillStyle = Math.random() < 0.012 ? theme.glow : theme.leaf[(p.tw * 10 | 0) % 3];
    ctx.beginPath(); ctx.arc(q.x, q.y, p.s * q.persp, 0, 6.28); ctx.fill();
  }
  ctx.globalAlpha = 1;
  for (let i = 0; i < 90; i++) {
    const t = i / 90, q = project(t, t * Math.PI * 10 + rotY, 1.02 * spread, cx, topY, treeH, maxR);
    if (q.z < -maxR * 0.25) continue;
    const on = Math.sin(now / 260 + i * 1.7) > -0.2;
    ctx.globalAlpha = on ? 1 : 0.25;
    ctx.fillStyle = ORNAMENTS[i % ORNAMENTS.length];
    ctx.shadowColor = ctx.fillStyle; ctx.shadowBlur = on ? 12 : 0;
    ctx.beginPath(); ctx.arc(q.x, q.y, 2.6 * q.persp, 0, 6.28); ctx.fill();
  }
  ctx.shadowBlur = 0; ctx.globalAlpha = 1;
  for (const b of baubles) {
    const q = project(b.t, b.a + rotY, 1.0 * spread, cx, topY, treeH, maxR);
    if (q.z < 0) continue;
    ctx.fillStyle = b.c; ctx.shadowColor = b.c; ctx.shadowBlur = 8;
    ctx.beginPath(); ctx.arc(q.x, q.y, b.s * q.persp, 0, 6.28); ctx.fill();
    ctx.shadowBlur = 0;
    ctx.fillStyle = "rgba(255,255,255,.85)";
    ctx.beginPath(); ctx.arc(q.x - b.s * 0.35, q.y - b.s * 0.35, b.s * 0.28, 0, 6.28); ctx.fill();
  }
  const chars = [...spiralText.repeat(Math.ceil(46 / spiralText.length))].slice(0, 46);
  ctx.textAlign = "center"; ctx.textBaseline = "middle";
  chars.forEach((ch, i) => {
    const t = 0.1 + (i / chars.length) * 0.86;
    const q = project(t, t * Math.PI * 7 + rotY, 1.14 * spread, cx, topY, treeH, maxR);
    if (q.z < -maxR * 0.1) return;
    const size = (13 + t * 17) * q.persp;
    ctx.globalAlpha = 0.25 + 0.75 * ((q.z / maxR) + 1) / 2;
    ctx.font = `700 ${size}px "Be Vietnam Pro", sans-serif`;
    ctx.fillStyle = theme.name; ctx.shadowColor = theme.glow; ctx.shadowBlur = 14;
    ctx.fillText(ch, q.x, q.y);
  });
  ctx.shadowBlur = 0; ctx.globalAlpha = 1;
  const starR = 17 + Math.sin(now / 420) * 2.5, sy = topY - 16;
  const sg = ctx.createRadialGradient(cx, sy, 2, cx, sy, 70);
  sg.addColorStop(0, "rgba(255,233,168,.85)"); sg.addColorStop(1, "rgba(255,233,168,0)");
  ctx.fillStyle = sg; ctx.beginPath(); ctx.arc(cx, sy, 70, 0, 6.28); ctx.fill();
  ctx.fillStyle = "#ffe9a8"; ctx.shadowColor = "#f6c453"; ctx.shadowBlur = 22;
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 ? starR * 0.45 : starR, a = -Math.PI / 2 + i * Math.PI / 5;
    ctx[i ? "lineTo" : "moveTo"](cx + Math.cos(a) * r, sy + Math.sin(a) * r);
  }
  ctx.closePath(); ctx.fill(); ctx.shadowBlur = 0;
  [[-1.15, "#c62828", 34], [1.05, "#1565c0", 28], [-0.55, "#6a1b9a", 24], [0.6, "#ef6c00", 22]].forEach(([off, c, s]) => {
    const gx = cx + off * maxR * 0.72, gy = baseY + treeH * 0.085;
    ctx.fillStyle = c; ctx.fillRect(gx - s / 2, gy - s, s, s);
    ctx.fillStyle = theme.glow; ctx.fillRect(gx - 3, gy - s, 6, s); ctx.fillRect(gx - s / 2, gy - s - 5, s, 7);
  });
  ctx.fillStyle = "#ffffff";
  for (const f of snow) {
    f.y += f.v * dt / 16.7; f.drift += dt / 1400;
    if (f.y > 1.02) { f.y = -0.02; f.x = Math.random(); }
    ctx.globalAlpha = 0.35 + f.s / 4;
    ctx.beginPath(); ctx.arc((f.x + Math.sin(f.drift) * 0.012) * W, f.y * H, f.s, 0, 6.28); ctx.fill();
  }
  ctx.globalAlpha = 1;
  for (let i = sparks.length - 1; i >= 0; i--) {
    const s = sparks[i];
    s.x += s.vx; s.y += s.vy; s.vy += 0.045; s.vx *= 0.985; s.life -= dt / 1100;
    if (s.life <= 0) { sparks.splice(i, 1); continue; }
    ctx.globalAlpha = Math.max(s.life, 0); ctx.fillStyle = s.c;
    ctx.shadowColor = s.c; ctx.shadowBlur = 8;
    ctx.beginPath(); ctx.arc(s.x, s.y, s.s, 0, 6.28); ctx.fill();
  }
  ctx.shadowBlur = 0; ctx.globalAlpha = 1;
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
if (isGift) setTimeout(() => { firework(W * 0.28, H * 0.3); firework(W * 0.72, H * 0.24); }, 650);
canvas.addEventListener("pointerdown", (e) => { dragging = true; moved = 0; lastX = e.clientX; canvas.setPointerCapture(e.pointerId); });
canvas.addEventListener("pointermove", (e) => {
  if (!dragging) return;
  const dx = e.clientX - lastX; lastX = e.clientX; moved += Math.abs(dx);
  rotY += dx * 0.008; velY = dx * 0.00045;
});
canvas.addEventListener("pointerup", (e) => {
  dragging = false;
  if (moved < 6) { burst = 1; firework(e.clientX, e.clientY); }
});
$("giftBtn").addEventListener("click", () => {
  $("giftBtn").classList.add("open");
  $("letter").classList.remove("hidden");
  document.querySelector(".gift-hint").textContent = "Merry Christmas! 🎄✨";
  burst = 1;
  firework(W * 0.5, H * 0.32); firework(W * 0.24, H * 0.42); firework(W * 0.76, H * 0.42);
  startMusic();
});
$("makeOwnBtn").addEventListener("click", () => { location.href = location.pathname; });
function buildLink() {
  const p = new URLSearchParams();
  const to = $("inTo").value.trim(), from = $("inFrom").value.trim(), msg = $("inMsg").value.trim();
  if (to) p.set("to", to);
  if (msg) p.set("msg", msg);
  if (from) p.set("from", from);
  if (themeKey !== "gold") p.set("theme", themeKey);
  return `${location.origin}${location.pathname}?${p}`;
}
$("inTheme").addEventListener("change", (e) => { themeKey = e.target.value; document.body.dataset.theme = themeKey; });
$("createBtn").addEventListener("click", () => {
  if (!$("inTo").value.trim()) { toast("Nhập tên người nhận trước nhé 🎄"); $("inTo").focus(); return; }
  $("resultLink").value = buildLink();
  $("result").classList.remove("hidden");
  burst = 1; firework(W * 0.5, H * 0.3);
  toast("Đã tạo link! Sao chép rồi gửi cho người ấy thôi 💌");
});
$("copyBtn").addEventListener("click", async () => {
  try { await navigator.clipboard.writeText($("resultLink").value); toast("Đã sao chép link ✓"); }
  catch { $("resultLink").select(); document.execCommand("copy"); toast("Đã sao chép link ✓"); }
});
$("previewBtn").addEventListener("click", () => { location.href = buildLink(); });
$("shareBtn").addEventListener("click", async () => {
  const url = isGift ? location.href : ($("resultLink").value || location.href);
  const data = { title: "🎄 Merry Christmas!", text: "Có một cây thông Giáng sinh làm riêng cho bạn nè, mở ra xem nhé!", url };
  if (navigator.share) { try { await navigator.share(data); } catch {} }
  else { try { await navigator.clipboard.writeText(url); toast("Đã sao chép link để chia sẻ ✓"); } catch { toast(url); } }
});
let toastTimer;
function toast(text) {
  const el = $("toast"); el.textContent = text; el.classList.remove("hidden");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.add("hidden"), 2600);
}
let audioCtx = null, musicTimer = null, playing = false;
const NOTE = { E: 659.25, G: 783.99, C: 523.25, D: 587.33, F: 698.46, A: 880, B: 987.77, c: 1046.5 };
const MELODY = [
  ["E",1],["E",1],["E",2],["E",1],["E",1],["E",2],["E",1],["G",1],["C",1.5],["D",.5],["E",4],
  ["F",1],["F",1],["F",1.5],["F",.5],["F",1],["E",1],["E",1],["E",.5],["E",.5],
  ["E",1],["D",1],["D",1],["E",1],["D",2],["G",2],
  ["E",1],["E",1],["E",2],["E",1],["E",1],["E",2],["E",1],["G",1],["C",1.5],["D",.5],["E",4],
  ["F",1],["F",1],["F",1.5],["F",.5],["F",1],["E",1],["E",1],["E",.5],["E",.5],
  ["G",1],["G",1],["F",1],["D",1],["C",4],
];
function playNote(freq, at, dur) {
  const osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
  osc.type = "triangle"; osc.frequency.value = freq;
  gain.gain.setValueAtTime(0, at);
  gain.gain.linearRampToValueAtTime(0.16, at + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, at + dur);
  osc.connect(gain).connect(audioCtx.destination);
  osc.start(at); osc.stop(at + dur + 0.05);
  const bell = audioCtx.createOscillator(), bg = audioCtx.createGain();
  bell.type = "sine"; bell.frequency.value = freq * 3;
  bg.gain.setValueAtTime(0.035, at);
  bg.gain.exponentialRampToValueAtTime(0.0001, at + dur * 0.6);
  bell.connect(bg).connect(audioCtx.destination);
  bell.start(at); bell.stop(at + dur);
}
function scheduleLoop() {
  if (!playing) return;
  const beat = 0.34; let at = audioCtx.currentTime + 0.06, total = 0;
  for (const [n, len] of MELODY) { playNote(NOTE[n], at, len * beat * 0.95); at += len * beat; total += len; }
  musicTimer = setTimeout(scheduleLoop, total * beat * 1000 + 900);
}
function startMusic() {
  if (playing) return;
  audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
  audioCtx.resume(); playing = true;
  $("musicBtn").classList.add("playing"); $("musicBtn").textContent = "❚❚";
  scheduleLoop();
}
function stopMusic() {
  playing = false; clearTimeout(musicTimer);
  if (audioCtx) audioCtx.suspend();
  $("musicBtn").classList.remove("playing"); $("musicBtn").textContent = "♪";
}
$("musicBtn").addEventListener("click", () => (playing ? stopMusic() : startMusic()));
