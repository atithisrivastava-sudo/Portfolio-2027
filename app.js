const C = CONTENT, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const clamp = (n, a = 0, b = 1) => Math.min(b, Math.max(a, n));
const ease = t => 1 - (1 - t) ** 3;
const two = n => String(n).padStart(2, "0");

/* ---------- building blocks ---------- */
const handles = "<i class=h></i><i class=h></i><i class=h></i><i class=h></i>";
const picture = (src, art, alt) => src ? `<img src="${esc(src)}" alt="${esc(alt)}">` : ART[art]();
const label = (text, color) => `<p class="label box" style="--c:${color}" data-type="${esc(text)}"><span class="sr">${esc(text)}</span><span aria-hidden="true"><b></b>_</span>${handles}</p>`;
const heading = (tag, color, title) => `<div class="heading">${label(tag, color)}<h2>${esc(title)}</h2></div>`;
const pill = () => `<div class="pill" aria-hidden="true">${ICON.pointer}<span>${esc(C.role)}</span></div>`;

// Splits text so each letter can fade in with the scroll. Screen readers get the plain sentence.
function reveal(tag, text, cls = "") {
  let green = false;
  const words = text.split(" ").map(w => {
    if (w.startsWith("*")) { green = true; w = w.slice(1); }
    const ends = w.includes("*"), stop = ends ? w.indexOf("*") : w.length;
    w = w.replace("*", "");
    const html = [...w].map((ch, i) => `<s${green && i < stop ? " class=g" : ""}>${esc(ch)}</s>`).join("");
    if (ends) green = false;
    return `<span class=w>${html}</span>`;
  }).join(" ");
  return `<${tag} class="reveal ${cls}" data-reveal><span class="sr">${esc(text.replaceAll("*", ""))}</span><span aria-hidden="true">${words}</span></${tag}>`;
}

const address = i => C.projects[i].slug || `project-${i + 1}`;
const projectCard = (p, i) => `<article class="project">
  <span class="tag">${ICON.comp} Project ${i + 1}</span>
  <a class="card box" style="--c:var(--purple)" href="#${address(i)}">
    <div class="info"><p class="meta">${esc(p.client)} <i></i> ${esc(p.date)}</p>${reveal("h3", p.title)}${reveal("p", p.summary, "sum")}<span class="btn">View case study ${ICON.right}</span></div>
    <div class="shot">${picture(p.image, p.art, p.title)}</div>${handles}
  </a></article>`;

/* ---------- pages ---------- */
const PAGES = {
  home: () => `
  <section class="hero">
    ${ribbon("loop", "load")}${ribbon("swoop", "load")}${STICKERS.pen()}${STICKERS.rocket()}
    <div class="intro">
      <p class="caption"><span>Intro</span><span class="avail"><i class="dots">${"<i></i>".repeat(9)}</i>${esc(C.available)}</span></p>
      <div class="box card" style="--c:var(--blue)">
        <div class="portrait">${picture(C.portrait, "portrait", C.name)}</div>
        <div class="hello"><h1>Hey, I am<br>${esc(C.name)}</h1><p>${esc(C.intro)}</p></div>${handles}
      </div>${pill()}
    </div>
  </section>
  <section class="more">
    ${label("More about me", "var(--green)")}
    <div class="box card bio" style="--c:var(--green)">${STICKERS.bulb()}${reveal("p", C.about)}${STICKERS.brain()}${handles}</div>
    <a class="btn" href="#about">Read my full story ${ICON.right}</a>
  </section>
  <section class="work">${ribbon("tail", "scroll")}
    ${heading("Featured projects", "var(--purple)", "Work I am proud of")}
    ${C.projects.slice(0, C.featured).map(projectCard).join("")}
    <div class="hookwrap">${ribbon("hook", "scroll")}</div>
  </section>
  <section class="services"><div class="pin">
    ${heading("What I offer", "var(--orange)", "How I can help")}
    <ul class="fan">${C.services.map(s => `<li>${SERVICE_ICONS[s.icon]()}<h3>${esc(s.title)}</h3></li>`).join("")}</ul>
  </div></section>
  <section class="quotes">
    ${heading("Testimonials", "#555", "What it’s like to work with me")}
    <div class="carousel" role="region" aria-label="Testimonials" tabindex="0">
      <div class="box card quote" style="--c:#555"><div class="slide"></div>${handles}</div>
      <div class="bar"><span class="count"></span><button aria-label="Previous testimonial">${ICON.left}</button><button aria-label="Next testimonial">${ICON.next}</button></div>
      <div class="track"><i></i></div>
    </div>
  </section>`,

  about: () => `
  <section class="me">${ribbon("loop", "scroll")}${ribbon("swoop", "scroll")}
    <button class="stack" aria-label="Show the next photo">${C.aboutPage.photos.map((p, i) => `<span class="polaroid"><span>${picture(p.image, "photo" + i % 3, p.caption)}</span><em>${esc(p.caption)}</em></span>`).join("")}</button>
    <div class="intro"><p class="caption purple"><span>${ICON.comp} About me</span></p>
      <div class="box card" style="--c:var(--purple)"><h1>${esc(C.aboutPage.title)}</h1><p>${esc(C.aboutPage.text)}</p>${handles}</div>${pill()}</div>
  </section>
  <section class="numbers">${STICKERS.rocket()}
    ${heading("By the numbers", "var(--purple)", "A snapshot of my journey")}
    <div class="stats">${C.stats.map((s, i) => `<div class="box card" style="--c:var(--purple)"><p class="top"><span>${two(i + 1)}</span><i></i></p>
      <p class="num" data-count="${s.value ?? ""}">${s.value ?? "X"}+</p><div class="ruler" aria-hidden="true">${Array.from({ length: 20 }, (_, n) => `<i class="${n < s.fill ? "on" : ""}" style="--n:${n}"></i>`).join("")}</div><p>${esc(s.label)}</p>${handles}</div>`).join("")}</div>
  </section>
  <section class="career">
    ${heading("Career checkpoints", "var(--green)", "A journey shaped by great teams.")}
    <div class="path"><svg aria-hidden="true"></svg><ol>${C.career.map((j, i) => `<li class="rise" tabindex="0" style="--c:${["#f01c1c", "#2f49e8", "#781edb", "#111", "#028c48"][i % 5]}"><div class="box job">
      ${j.current ? '<span class="now">Currently here</span>' : ""}<p class="top"><b>${two(i + 1)}</b><span>${esc(j.dates)}</span></p>
      <svg class="mark" viewBox="0 0 48 48" width="44" height="44" stroke="currentColor" aria-hidden="true">${MARKS[i % 5]}</svg>
      <h3>${esc(j.company)}</h3><p class="role">${esc(j.role)}</p><p class="place">${esc(j.place)}</p><p>${esc(j.text)}</p>${handles}</div></li>`).join("")}</ol></div>
  </section>`,

  projects: () => `<section class="work all">
    <h1 class="title">Projects worth exploring</h1>${C.projects.map(projectCard).join("")}<div class="hookwrap">${ribbon("hook", "scroll")}</div></section>`,

  project: i => {
    const p = C.projects[i], n = (i + 1) % C.projects.length, cs = { ...C.caseStudy, ...p }, story = STORIES[p.slug];
    if (story) return `<article class="case story">
      <a class="btn" href="#projects">${ICON.left} All projects</a>
      <p class="meta">${esc(p.client)} <i></i> ${esc(p.date)}</p><h1>${esc(p.title)}</h1><p class="lead">${esc(p.summary)}</p>
      <div class="cols">${story()}</div>
      <a class="btn" href="#${address(n)}">Next: ${esc(C.projects[n].title)} ${ICON.right}</a></article>`;
    return `<article class="case">
      <a class="btn" href="#projects">${ICON.left} All projects</a>
      <p class="meta">${esc(p.client)} <i></i> ${esc(p.date)}</p><h1>${esc(p.title)}</h1><p class="lead">${esc(p.summary)}</p>
      <div class="box card cover" style="--c:var(--purple)">${picture(p.image, p.art, p.title)}${handles}</div>
      <dl>${cs.facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
      ${cs.sections.map(s => `<section><h2>${esc(s.title)}</h2><p>${esc(s.text)}</p></section>`).join("")}
      <a class="btn" href="#${address(n)}">Next: ${esc(C.projects[n].title)} ${ICON.right}</a></article>`;
  },
};

/* ---------- shared chrome ---------- */
$(".logo").textContent = C.logo;
const social = ([name, url]) => url
  ? `<a href="${esc(url)}" target="_blank" rel="noopener" aria-label="${name}">${ICON[name] || esc(name)}</a>`
  : `<button data-soon="${name} link coming soon" aria-label="${name}, coming soon">${ICON[name] || esc(name)}</button>`;
$("footer").innerHTML = `${ribbon("loop", "scroll", true)}${ribbon("swoop", "scroll", true)}
  <p class="ask">Ready for the work?</p><p class="talk">Let’s talk</p>
  <div class="contact">${handles}<div><p>Currently open for collaboration</p><button class="mail"><span>${esc(C.email)}</span>${ICON.copy}<span class="sr">Copy email</span></button></div>
  <div><p>Connect on socials</p><div class="socials">${Object.entries(C.socials).map(social).join("")}</div></div></div>`;
$(".dock").innerHTML = [["home", "Home", ICON.home], ["about", "About me", ICON.user], ["projects", "Projects", ICON.list]]
  .map(([id, t, ic]) => `<a href="#${id}" data-page="${id}" aria-label="${t}">${ic}<span aria-hidden="true">${t}</span></a>`).join("") +
  (C.resume ? `<a href="${esc(C.resume)}" download aria-label="Download resume">${ICON.down}<span aria-hidden="true">Download resume</span></a>`
    : `<button data-soon="Resume coming soon" aria-label="Download resume, coming soon">${ICON.down}<span aria-hidden="true">Download resume</span></button>`);

let toastTimer;
function toast(t) { const el = $(".toast"); el.textContent = t; el.classList.add("on"); clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove("on"), 2200); }
document.addEventListener("click", async e => {
  const soon = e.target.closest("[data-soon]");
  if (soon) toast(soon.dataset.soon);
  if (e.target.closest(".mail")) try { await navigator.clipboard.writeText(C.email); toast("Email copied"); } catch { toast(C.email); }
  const jump = e.target.closest("[data-jump]");
  if (jump) document.getElementById(jump.dataset.jump).scrollIntoView({ behavior: still ? "auto" : "smooth" });
  if (e.target.closest(".skip")) { e.preventDefault(); $("main").focus(); }
});

/* ---------- motion ---------- */
let frame, cleanup = [];
function onScroll() { frame ||= requestAnimationFrame(() => { frame = 0; paint(); }); }
addEventListener("scroll", onScroll, { passive: true });
addEventListener("resize", () => { connect(); onScroll(); });

function paint() {
  const vh = innerHeight;
  for (const el of $$("[data-reveal]")) {
    const r = el.getBoundingClientRect();
    if (r.top > vh * 1.2 || r.bottom < -vh) continue;
    const letters = el._s ||= $$("s", el), big = el.closest(".bio");
    // Long text fills over a longer stretch of scrolling.
    const p = still ? 2 : (vh * (big ? .82 : .92) - r.top) / (big ? vh * .42 : r.height + vh * .12);
    const head = p * (letters.length + 14);
    letters.forEach((s, i) => s.style.opacity = clamp((head - i) / 14, .1));
  }
  for (const path of $$('[data-draw="scroll"]')) {
    const r = path.ownerSVGElement.getBoundingClientRect();
    const p = still ? 1 : clamp((vh * 1.05 - r.top) / (Math.min(r.height, vh) * .95));
    path.style.strokeDashoffset = 1 - p; path.style.opacity = p > .01 ? 1 : 0;
  }
  const rail = $(".rail");
  if (rail) {
    const here = $$("[data-part]").filter(s => s.getBoundingClientRect().top < vh * .4).pop() || $("[data-part]");
    const old = $("[aria-current]", rail), now = $(`[data-jump="${here.id}"]`, rail);
    if (old !== now) {
      old?.removeAttribute("aria-current"); now.setAttribute("aria-current", "true");
      if (rail.scrollWidth > rail.clientWidth) rail.scrollTo({ left: now.offsetLeft - 20 });
    }
  }
  const sv = $(".services");
  if (sv) {
    const r = sv.getBoundingClientRect(), pinned = getComputedStyle($(".pin")).position === "sticky";
    const t = (vh * .35 - r.top) / (r.height - vh * .75) * C.services.length;
    $$(".fan li").forEach((li, i) => { const p = still || !pinned ? 1 : ease(clamp(t - i)); li.style.setProperty("--y", (1 - p) * 105 + "vh"); li.style.setProperty("--x", (1 - p) * -70 + "px"); });
  }
}

const seen = new IntersectionObserver(list => list.forEach(({ isIntersecting, target: el }) => {
  if (!isIntersecting) return;
  seen.unobserve(el); el.classList.add("in");
  if (el.dataset.type) type($("b", el), el.dataset.type);
  const n = Number(el.dataset.count);
  if (n && !still) { const t0 = performance.now(); (function tick(t) { const p = clamp((t - t0) / 1200); el.textContent = Math.round(n * ease(p)) + "+"; if (p < 1) requestAnimationFrame(tick); })(t0); }
}), { rootMargin: "0px 0px -8% 0px" });

function type(el, text) {
  if (still) return el.textContent = text;
  let i = 0;
  const id = setInterval(() => { el.textContent = text.slice(0, ++i); if (i >= text.length) clearInterval(id); }, 55);
  cleanup.push(() => clearInterval(id));
}

// Dashed lines that join the career cards, measured from where the cards sit.
function connect() {
  const svg = $(".path > svg"); if (!svg) return;
  const at = $$(".path li").map(li => ({ x: li.offsetLeft + li.offsetWidth / 2, y: li.offsetTop + li.offsetHeight / 2 }));
  svg.innerHTML = at.slice(1).map((b, i) => { const a = at[i], s = (b.x - a.x) * .25; return `<path d="M${a.x} ${a.y}Q${(a.x + b.x) / 2 + s} ${a.y + (b.y - a.y) * .35} ${b.x} ${b.y}"/>`; }).join("");
}

function carousel() {
  const root = $(".carousel"); if (!root) return;
  const bar = $(".track i", root), list = C.testimonials; let now = 0, anim;
  const show = (i, first) => {
    now = (i + list.length) % list.length; const q = list[now];
    $(".slide", root).innerHTML = `${reveal("blockquote", `“${q.quote}”`)}<p class="who"><span class="face">${picture(q.image, "portrait", q.name)}</span><span><b>${esc(q.name)}</b><br>${esc(q.role)}</span></p>`;
    $(".count", root).innerHTML = `<b>${two(now + 1)} /</b> ${two(list.length)}`;
    if (!first) $$("s", root).forEach((s, n) => { s.parentElement.parentElement.parentElement.removeAttribute("data-reveal"); if (!still) s.animate([{ opacity: .1 }, { opacity: 1 }], { duration: 350, delay: n * 7, fill: "backwards" }); });
    anim?.cancel();
    // The bar fills, then moves on. It waits while the reader is hovering or focused, and never runs for reduced motion.
    if (still) return bar.style.transform = `scaleX(${(now + 1) / list.length})`;
    anim = bar.animate([{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], 7000);
    if (!visible || held) anim.pause();
    anim.onfinish = () => show(now + 1);
  };
  let visible = false, held = false;
  const sync = () => anim && anim.playState !== "finished" && (visible && !held ? anim.play() : anim.pause());
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (!still) sync(); }, { threshold: .5 });
  io.observe(root); cleanup.push(() => { io.disconnect(); if (anim) { anim.onfinish = null; anim.cancel(); } });
  for (const [ev, v] of [["pointerenter", true], ["pointerleave", false], ["focusin", true], ["focusout", false]]) root.addEventListener(ev, () => { held = v; if (!still) sync(); });
  const [prev, next] = $$("button", root);
  prev.onclick = () => show(now - 1); next.onclick = () => show(now + 1);
  root.addEventListener("keydown", e => { if (e.key === "ArrowLeft") show(now - 1); if (e.key === "ArrowRight") show(now + 1); });
  show(0, true);
}

/* ---------- routing ---------- */
function route() {
  const id = location.hash.slice(1), m = id.match(/^project-(\d+)$/), i = m ? m[1] - 1 : C.projects.findIndex(p => p.slug && p.slug === id);
  if (C.projects[i]) return { key: id, nav: "projects", title: C.projects[i].title, html: () => PAGES.project(i) };
  const key = ["about", "projects"].includes(id) ? id : "home";
  return { key, nav: key, title: { home: "Portfolio", about: "About", projects: "Projects" }[key], html: PAGES[key] };
}
function mark(r) { $$(".dock a[data-page]").forEach(a => a.dataset.page === r.nav ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current")); document.body.dataset.page = r.nav; }
function render(r, focus) {
  cleanup.forEach(f => f()); cleanup = [];
  mark(r); document.title = `${C.logo} · ${r.title}`;
  const main = $("main"); main.innerHTML = r.html(); scrollTo(0, 0);
  if (focus) main.focus({ preventScroll: true });
  carousel(); connect(); paint();
  const stack = $(".stack"); if (stack) stack.onclick = () => stack.append(stack.firstElementChild);
  $$(".label, .num, .rise, .ruler", main).forEach(el => seen.observe(el));
  requestAnimationFrame(() => requestAnimationFrame(() => main.classList.add("ready")));
}
let current = route(), busy = false;
history.scrollRestoration = "manual";
render(current);
async function go() {
  if (busy) return;
  const r = route(); if (r.key === current.key) return;
  busy = true; mark(r);
  const panels = $$(".wipe i"), move = (from, to, order) => Promise.all(order.map((n, k) => panels[n].animate([{ transform: `translateX(${from}%)` }, { transform: `translateX(${to}%)` }], { duration: 650, delay: k * 110, easing: "cubic-bezier(.7,0,.25,1)", fill: "both" }).finished));
  if (!still) await move(-101, 0, [0, 1, 2]);
  current = r; $("main").classList.remove("ready"); render(r, true);
  if (!still) { await move(0, 101, [2, 1, 0]); panels.forEach(p => p.getAnimations().forEach(a => a.cancel())); }
  busy = false; go(); // catches a click made during the wipe
}
addEventListener("hashchange", go);
document.addEventListener("click", e => { const a = e.target.closest('a[href^="#"]'); if (a && a.getAttribute("href").slice(1) === current.key) { e.preventDefault(); scrollTo({ top: 0, behavior: still ? "auto" : "smooth" }); } });
document.fonts?.ready.then(() => { connect(); paint(); });
