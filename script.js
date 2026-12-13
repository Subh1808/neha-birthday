/* ============================================
   EDIT THESE SETTINGS TO PERSONALISE THE SITE
   ============================================ */
const CONFIG = {
  password: "30122007",              // her date of birth (DDMMYYYY)
  passwordHint: "Hint: 364th day and Angel was born 👼",
  name: "Neha",                      // birthday person
  age: 19,                           // set to null to hide
  from: "Love you so much 🫂❤️‍🩹",

  // The message is split over two pages so each one fits on the screen without scrolling
  messagePages: [
    "Happiest birthday to the most beautiful girl, inside and out. 🫂❤️\n\n" +
    "I honestly don't know how to put into words what your friendship means to me. " +
    "You came into my life much later, but still, it was the best thing in my life. 🥹💗",

    "Thank you for always being there no matter what. There have been so many moments " +
    "when a simple conversation with you made my day better. We've shared so many laughs, " +
    "silly conversations, unforgettable memories, and moments that I'll always carry with me. 🎀🤌🏼\n\n" +
    "And even if we don't always say it out loud, I hope you know how special you are to me. 💖💞"
  ],

  reasons: [
    { emoji: "💖", text: "You're beautiful inside and out" },
    { emoji: "😄", text: "Your laughs make my day better" },
    { emoji: "🫂", text: "You're always there, no matter what" },
    { emoji: "🎀", text: "You make memories worth carrying forever" }
  ],

  // Background music: put your song in a folder called "music" next to index.html
  // and name it song.mp3 (or change the name here)
  music: "music/ik-vaari-aa.mp3",
  musicVolume: 0.6,                  // 0 (silent) to 1 (full)
  musicFadeIn: 2000,                 // fade-in time at the start, in milliseconds
  musicFadeOut: 1700,                // fade-out time when she presses Replay, in milliseconds

  // Photos live in a folder called "photos" next to index.html:
  // 1.jpg, 2.jpg ... 20.jpg (if they are .png or .jpeg, change PHOTO_EXT)
  photoFolder: "photos",
  PHOTO_EXT: "jpg",

  // One small note for each of the 20 photos (shown under the photo)
  notes: [
    "Meet the girl who makes ordinary days feel special ✨",
    "That smile? It fixes bad days instantly 😊",
    "Silly conversations with you are my favourite kind 🤪",
    "You came into my life late, but landed right in my heart 💗",
    "Some people just feel like home. You're one of them 🏡",
    "Your laugh is honestly the best sound ever 😂",
    "Thank you for always being there, no matter what 🫂",
    "Beautiful inside and out, always 🌸",
    "One chat with you can turn my whole day around ☀️",
    "Unforgettable memories, and so many more to come 📸",
    "Your kindness is your superpower 💫",
    "Friends like you are rare, and I got lucky 🍀",
    "Pure joy, that's what you bring 🌈",
    "I'll carry these moments with me forever 🎀",
    "You never need a reason to shine, you just do 🌟",
    "Every laugh we've shared is a treasure 💎",
    "Stay this lovely and this real, always 🌷",
    "Turning 19? Honestly, you're just getting started 🎂",
    "Wishing you all the happiness you give to others 💞",
    "Love you so much, Neha. Happiest birthday! ❤️🎉"
  ],

  // Shown when she taps "Open your final wish"
  finalWish:
    "May this year bring you everything you deserve, and a little more.\n" +
    "Never stop being the amazing, beautiful you. 🌷\n" +
    "Happy Birthday, Neha! 💖"
};

/* ============================================
   PASSWORD LOGIC
   ============================================ */
const lockScreen = document.getElementById("lock-screen");
const siteEl = document.getElementById("birthday-site");
const form = document.getElementById("lock-form");
const input = document.getElementById("password-input");
const errorMsg = document.getElementById("error-msg");
const lockCard = document.querySelector(".lock-card");

document.getElementById("lock-hint").textContent = CONFIG.passwordHint;

form.addEventListener("submit", (e) => {
  e.preventDefault();
  // Ignore spaces, slashes, dashes and dots, so 30/12/2007, 30-12-2007 and 30122007 all work
  const clean = (s) => s.toLowerCase().replace(/[\s\/\-.]/g, "");
  if (clean(input.value) === clean(CONFIG.password)) {
    sessionStorage.setItem("unlocked", "yes");
    unlock();
    startMusic(); // runs right after her click, so the browser allows sound
  } else {
    errorMsg.textContent = "Oops, wrong password. Try again! 🙈";
    lockCard.classList.remove("shake");
    void lockCard.offsetWidth; // restart animation
    lockCard.classList.add("shake");
    input.value = "";
    input.focus();
  }
});

function unlock() {
  lockScreen.classList.add("hidden");
  siteEl.classList.remove("hidden");
  buildSite();
  resizeCanvas();
  history.pushState({ site: true }, ""); // lets the phone's Back button step back through the pages
  showPage(0);
  startConfetti(220);
}

/* ============================================
   BACKGROUND MUSIC
   ============================================ */
const music = document.getElementById("bg-music");
const musicBtn = document.getElementById("music-btn");
let musicOn = false;

music.src = CONFIG.music;
music.volume = CONFIG.musicVolume;
// No song file found? Hide the button instead of showing a broken one
music.addEventListener("error", () => musicBtn.classList.add("hidden"));

function updateMusicBtn() {
  musicBtn.textContent = musicOn ? "🎵" : "🔇";
  musicBtn.classList.toggle("muted", !musicOn);
  musicBtn.title = musicOn ? "Turn music off" : "Turn music on";
}

// Smoothly changes the volume to `target` over `ms` milliseconds
let fadeTimer = null;
function fadeTo(target, ms, done) {
  clearInterval(fadeTimer);
  const from = music.volume;
  const steps = Math.max(1, Math.round(ms / 50));
  let i = 0;
  fadeTimer = setInterval(() => {
    i++;
    music.volume = Math.min(1, Math.max(0, from + ((target - from) * i) / steps));
    if (i >= steps) {
      clearInterval(fadeTimer);
      fadeTimer = null;
      if (done) done();
    }
  }, 50);
}

// Starts the song quietly and fades it in
function startMusic(fadeMs = CONFIG.musicFadeIn) {
  if (music.paused) music.volume = 0;
  const p = music.play();
  const started = () => {
    musicOn = true;
    updateMusicBtn();
    fadeTo(CONFIG.musicVolume, fadeMs);
  };
  if (p && p.then) {
    p.then(started)
     .catch(() => { musicOn = false; updateMusicBtn(); }); // blocked: she can tap the button
  } else {
    started();
  }
}

// Fades the song out, then stops it
function stopMusic(fadeMs, rewind) {
  musicOn = false;
  updateMusicBtn();
  fadeTo(0, fadeMs, () => {
    music.pause();
    if (rewind) music.currentTime = 0;
  });
}

musicBtn.addEventListener("click", () => {
  if (musicOn) stopMusic(600, false);
  else startMusic(1500);
});
updateMusicBtn();

/* ============================================
   TYPEWRITER (emoji-safe)
   ============================================ */
const reduceMotion =
  window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Split into whole characters, keeping emojis (even multi-part ones) in one piece
function splitChars(text) {
  if (typeof Intl !== "undefined" && Intl.Segmenter) {
    return Array.from(new Intl.Segmenter(undefined, { granularity: "grapheme" }).segment(text), (s) => s.segment);
  }
  return Array.from(text);
}

// Shows nothing yet, but reserves the full space so the layout doesn't jump while typing
function setGhost(el, text) {
  clearTimeout(el._twTimer);
  el._chars = splitChars(text);
  el.textContent = "";
  const wrap = document.createElement("span");
  wrap.className = "tw";
  const done = document.createElement("span");
  done.className = "t-done";
  const rest = document.createElement("span");
  rest.className = "t-rest";
  rest.textContent = text;
  wrap.appendChild(done);
  wrap.appendChild(rest);
  el.appendChild(wrap);
  el._done = done;
  el._rest = rest;
  el._count = 0;
}

function showTyped(el, n) {
  el._count = n;
  el._done.textContent = el._chars.slice(0, n).join("");
  el._rest.textContent = el._chars.slice(n).join("");
}

function finishTyping(el) {
  if (!el._chars) return;
  clearTimeout(el._twTimer);
  showTyped(el, el._chars.length);
  el._done.classList.remove("caret");
}

function typeText(el, speed = 40) {
  if (!el._chars) return;
  if (reduceMotion) { finishTyping(el); return; }
  clearTimeout(el._twTimer);
  showTyped(el, 0);
  el._done.classList.add("caret");
  const step = () => {
    const n = el._count + 1;
    showTyped(el, n);
    if (n >= el._chars.length) {
      el._done.classList.remove("caret");
      return;
    }
    const ch = el._chars[n - 1];
    const pause = /[.,!?]/.test(ch) ? speed * 6 : speed;
    el._twTimer = setTimeout(step, pause);
  };
  el._twTimer = setTimeout(step, 300);
}

// Types only the first time a page is opened; after that the full text is just shown
function playOnce(el, speed) {
  if (el._typedOnce) { finishTyping(el); return; }
  el._typedOnce = true;
  typeText(el, speed);
}

/* ============================================
   BUILD CONTENT
   ============================================ */
const msgEls = [document.getElementById("msg-1"), document.getElementById("msg-2")];
const finalWishEl = document.getElementById("final-wish");

let built = false;
function buildSite() {
  if (built) return;
  built = true;

  document.getElementById("birthday-name").textContent = CONFIG.name;
  document.getElementById("birthday-age").textContent =
    CONFIG.age ? `Cheers to ${CONFIG.age} beautiful years of you ✨` : "";
  document.getElementById("birthday-from").textContent = CONFIG.from;

  // Message pages (typed out when each page opens; tap the card to show it all at once)
  msgEls.forEach((el, i) => {
    setGhost(el, CONFIG.messagePages[i] || "");
    el.closest(".message-card").addEventListener("click", () => finishTyping(el));
  });

  const reasons = document.getElementById("reasons");
  CONFIG.reasons.forEach((r) => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `<span class="emoji">${r.emoji}</span><p>${r.text}</p>`;
    reasons.appendChild(card);
  });

  buildSlider();
  buildCake();
  buildPages();
}

/* ============================================
   PAGES (full screen, no scrolling)
   ============================================ */
const pages = Array.from(document.querySelectorAll(".page"));
const PAGE_PHOTOS = 4; // index of the photo page (0-based)
let currentPage = -1;

const enterHooks = {
  1: () => playOnce(msgEls[0], 34),
  2: () => playOnce(msgEls[1], 34),
  [PAGE_PHOTOS]: () => { sliderVisible = true; playNote(slideIndex); }
};
const leaveHooks = {
  1: () => { if (msgEls[0]._typedOnce) finishTyping(msgEls[0]); },
  2: () => { if (msgEls[1]._typedOnce) finishTyping(msgEls[1]); },
  [PAGE_PHOTOS]: () => {
    sliderVisible = false;
    const el = noteEls[slideIndex];
    if (el) { el._played = false; setGhost(el, el._chars.join("")); }
  }
};

function buildPages() {
  const dots = document.getElementById("dots");
  pages.forEach(() => {
    const d = document.createElement("span");
    d.className = "dot";
    dots.appendChild(d);
  });
  // Back always goes to the page right before the current one
  document.getElementById("nav-prev").addEventListener("click", () => showPage(currentPage - 1));
  document.getElementById("nav-next").addEventListener("click", () => {
    // On the last page this button ("Replay") signs out and returns to the password page
    if (currentPage === pages.length - 1) signOut();
    else showPage(currentPage + 1);
  });

  document.addEventListener("keydown", (e) => {
    if (siteEl.classList.contains("hidden")) return;
    const onPhotos = currentPage === PAGE_PHOTOS;
    if (e.key === "ArrowRight") {
      if (onPhotos) goTo(slideIndex + 1);
      // the first page moves on only with the Celebrate button
      else if (currentPage > 0 && currentPage < pages.length - 1) showPage(currentPage + 1);
    }
    if (e.key === "ArrowLeft") onPhotos ? goTo(slideIndex - 1) : showPage(currentPage - 1);
  });

  // The phone's / browser's own Back button also goes to the previous page
  window.addEventListener("popstate", () => {
    if (siteEl.classList.contains("hidden")) return;
    if (currentPage > 0) {
      showPage(currentPage - 1);
      history.pushState({ site: true }, ""); // keep it ready for the next press
    }
  });
}

// Signs out: stops the music, resets every page and goes back to the password page
function signOut() {
  sessionStorage.removeItem("unlocked");

  stopMusic(CONFIG.musicFadeOut, true); // fades out while the password page appears

  msgEls.forEach((el, i) => {
    el._typedOnce = false;
    setGhost(el, CONFIG.messagePages[i] || "");
  });
  finalWishEl.classList.add("hidden");
  document.getElementById("final-btn").classList.remove("hidden");
  if (resetCake) resetCake();
  sliderVisible = false;
  goTo(0);
  celebrating = false;

  pieces = [];
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  currentPage = -1;
  pages.forEach((p) => p.classList.remove("active", "before"));

  siteEl.classList.add("hidden");
  lockScreen.classList.remove("hidden");
  input.value = "";
  errorMsg.textContent = "";
  input.focus();
}

function showPage(n) {
  if (n < 0 || n >= pages.length || n === currentPage) return;
  if (leaveHooks[currentPage]) leaveHooks[currentPage]();
  currentPage = n;

  pages.forEach((p, i) => {
    p.classList.toggle("active", i === n);
    p.classList.toggle("before", i < n);
  });
  pages[n].scrollTop = 0;

  document.getElementById("nav-prev").classList.toggle("off", n === 0);
  // The first page has no Next button: the Celebrate button takes her to the next page
  document.getElementById("nav-next").classList.toggle("off", n === 0);
  const lastPage = n === pages.length - 1;
  document.getElementById("nav-next").textContent = lastPage ? "Replay 🔁" : "Next ›";
  document.querySelectorAll(".dot").forEach((d, i) => d.classList.toggle("active", i === n));

  if (enterHooks[n]) enterHooks[n]();
}

/* ============================================
   PHOTO SLIDER (arrows, swipe, keyboard)
   ============================================ */
let slideIndex = 0;
let slideCount = 0;
let sliderVisible = false;
const noteEls = [];

// Types the note of the current photo (only while the photo page is open)
function playNote(i) {
  const el = noteEls[i];
  if (!el || el._played) return;
  el._played = true;
  typeText(el, 42);
}

function buildSlider() {
  const track = document.getElementById("track");
  const fallbackEmoji = ["🎈", "🎂", "🎁", "🥳", "🍰", "✨", "💖"];
  slideCount = CONFIG.notes.length;

  CONFIG.notes.forEach((note, i) => {
    const slide = document.createElement("div");
    slide.className = "slide";

    const frame = document.createElement("div");
    frame.className = "frame";

    const img = document.createElement("img");
    img.src = `${CONFIG.photoFolder}/${i + 1}.${CONFIG.PHOTO_EXT}`;
    img.alt = `Photo ${i + 1}`;
    img.loading = i < 2 ? "eager" : "lazy";
    img.addEventListener("error", () => slide.classList.add("missing"));

    const ph = document.createElement("span");
    ph.className = "ph";
    ph.textContent = fallbackEmoji[i % fallbackEmoji.length];

    frame.appendChild(img);
    frame.appendChild(ph);

    const p = document.createElement("p");
    p.className = "note";
    setGhost(p, note);
    noteEls.push(p);

    slide.appendChild(frame);
    slide.appendChild(p);
    track.appendChild(slide);
  });

  document.getElementById("prev").addEventListener("click", () => goTo(slideIndex - 1));
  document.getElementById("next").addEventListener("click", () => goTo(slideIndex + 1));

  // Swipe on touch screens
  const viewport = document.getElementById("viewport");
  let startX = null;
  viewport.addEventListener("touchstart", (e) => { startX = e.touches[0].clientX; }, { passive: true });
  viewport.addEventListener("touchend", (e) => {
    if (startX === null) return;
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 40) goTo(slideIndex + (dx < 0 ? 1 : -1));
    startX = null;
  });

  goTo(0);
}

function goTo(i) {
  const previous = slideIndex;
  slideIndex = Math.max(0, Math.min(slideCount - 1, i));
  if (slideIndex !== previous && noteEls[previous]) {
    // reset the note we left so it types again when she comes back
    noteEls[previous]._played = false;
    setGhost(noteEls[previous], noteEls[previous]._chars.join(""));
  }
  if (slideIndex !== previous) {
    setTimeout(() => { if (sliderVisible) playNote(slideIndex); }, 250);
  }
  document.getElementById("track").style.transform = `translateX(-${slideIndex * 100}%)`;
  document.getElementById("counter").textContent = `${slideIndex + 1} / ${slideCount}`;
  // Arrows only show when there is a photo in that direction
  document.getElementById("prev").classList.toggle("off", slideIndex === 0);
  document.getElementById("next").classList.toggle("off", slideIndex === slideCount - 1);
}

/* ============================================
   CAKE (tap to cut into 8 equal slices)
   ============================================ */
const SVG_NS = "http://www.w3.org/2000/svg";
// The cake is drawn in 3/4 view: a round top (a squashed circle) with a side wall below it
const CX = 150, CY = 130;   // centre of the top
const R = 105, RY = 50;     // top radius across, and squashed for perspective
const H = 46;               // height of the cake side

// Point on the cake: f = fraction of the radius, deg = angle, dy = shift down the side
function pt(f, deg, dy = 0) {
  const a = (deg * Math.PI) / 180;
  return [CX + f * R * Math.cos(a), CY + dy + f * RY * Math.sin(a)];
}
function svgEl(name, attrs) {
  const el = document.createElementNS(SVG_NS, name);
  Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
  return el;
}

let resetCake = null;

function buildCake() {
  const svg = document.getElementById("cake-svg");
  const wedges = document.getElementById("wedges");
  const lines = document.getElementById("cut-lines");
  const SLICES = 8;
  const STEP = 360 / SLICES; // 45 degrees each, so all slices are equal
  const f2 = (n) => n.toFixed(2);

  // Colours for the frosting and the chocolate side
  const defs = svgEl("defs", {});
  defs.innerHTML =
    '<linearGradient id="topGrad" gradientUnits="userSpaceOnUse" x1="0" y1="80" x2="0" y2="182">' +
      '<stop offset="0" stop-color="#fff3f8"/><stop offset="1" stop-color="#ffb3cf"/></linearGradient>' +
    '<linearGradient id="sideGrad" gradientUnits="userSpaceOnUse" x1="0" y1="130" x2="0" y2="226">' +
      '<stop offset="0" stop-color="#a86a3c"/><stop offset="1" stop-color="#6a3a1d"/></linearGradient>';
  svg.insertBefore(defs, svg.firstChild);

  const slices = [];
  for (let i = 0; i < SLICES; i++) {
    const a1 = -90 + i * STEP;
    slices.push({ i, a1, a2: a1 + STEP, mid: a1 + STEP / 2 });
  }
  // Paint the back slices first so the front ones overlap them
  slices.sort((x, y) => Math.sin((x.mid * Math.PI) / 180) - Math.sin((y.mid * Math.PI) / 180));

  const sprinkleColors = ["#ffd166", "#06d6a0", "#118ab2", "#ef476f", "#ffffff"];

  slices.forEach(({ i, a1, a2, mid }) => {
    const rad = (mid * Math.PI) / 180;
    const front = Math.sin(rad) > 0;

    const g = svgEl("g", { class: "wedge" });
    g.style.setProperty("--dx", `${f2(Math.cos(rad) * 22)}px`);
    g.style.setProperty("--dy", `${f2(Math.sin(rad) * 12)}px`);

    const [x1, y1] = pt(1, a1);
    const [x2, y2] = pt(1, a2);

    if (front) {
      // chocolate side wall
      g.appendChild(svgEl("path", {
        d: `M${f2(x1)} ${f2(y1)} L${f2(x1)} ${f2(y1 + H)} A${R} ${RY} 0 0 1 ${f2(x2)} ${f2(y2 + H)} L${f2(x2)} ${f2(y2)} A${R} ${RY} 0 0 0 ${f2(x1)} ${f2(y1)} Z`,
        fill: "url(#sideGrad)"
      }));
      // cream layer in the middle of the side
      const [m1x, m1y] = pt(1, a1, H * 0.5);
      const [m2x, m2y] = pt(1, a2, H * 0.5);
      g.appendChild(svgEl("path", {
        d: `M${f2(m1x)} ${f2(m1y)} A${R} ${RY} 0 0 1 ${f2(m2x)} ${f2(m2y)}`,
        fill: "none", stroke: "#fff1dc", "stroke-width": 6
      }));
    }

    // frosting on top
    g.appendChild(svgEl("path", {
      d: `M${CX} ${CY} L${f2(x1)} ${f2(y1)} A${R} ${RY} 0 0 1 ${f2(x2)} ${f2(y2)} Z`,
      fill: "url(#topGrad)"
    }));
    // white rim along the edge
    g.appendChild(svgEl("path", {
      d: `M${f2(x1)} ${f2(y1)} A${R} ${RY} 0 0 1 ${f2(x2)} ${f2(y2)}`,
      fill: "none", stroke: "#ffffff", "stroke-width": 3.5, "stroke-linecap": "round", opacity: 0.9
    }));

    // pearls near the rim
    [a1 + 11, a1 + 34].forEach((ang) => {
      const [px, py] = pt(0.9, ang);
      g.appendChild(svgEl("circle", { cx: f2(px), cy: f2(py), r: 3.2, fill: "#ffffff", opacity: 0.95 }));
    });

    // sprinkles
    for (let s = 0; s < 4; s++) {
      const ang = a1 + 7 + s * 10.5;
      const fr = 0.32 + (((i * 3 + s * 5) % 5) * 0.09);
      const [px, py] = pt(fr, ang);
      const dir = (((i * 37 + s * 61) % 180) * Math.PI) / 180;
      g.appendChild(svgEl("line", {
        x1: f2(px), y1: f2(py), x2: f2(px + 5 * Math.cos(dir)), y2: f2(py + 3 * Math.sin(dir)),
        stroke: sprinkleColors[(i + s) % sprinkleColors.length], "stroke-width": 2.4, "stroke-linecap": "round"
      }));
    }

    // cherry
    const [cx, cy] = pt(0.62, mid);
    g.appendChild(svgEl("circle", { cx: f2(cx), cy: f2(cy), r: 6.5, fill: "#d90429" }));
    g.appendChild(svgEl("circle", { cx: f2(cx - 2), cy: f2(cy - 2), r: 1.9, fill: "#ffffff", opacity: 0.85 }));

    wedges.appendChild(g);
  });

  // 4 straight cuts through the centre = 8 equal slices
  for (let k = 0; k < SLICES / 2; k++) {
    const ang = -90 + k * STEP;
    const [x1, y1] = pt(1.03, ang);
    const [x2, y2] = pt(1.03, ang + 180);
    const line = svgEl("line", { x1: f2(x1), y1: f2(y1), x2: f2(x2), y2: f2(y2) });
    line.style.transitionDelay = `${(k * 0.15).toFixed(2)}s`;
    lines.appendChild(line);
  }

  const wrap = document.getElementById("cake-wrap");
  const hint = document.getElementById("cake-hint");
  let state = "whole";

  // Lets "Start again" put the cake back together
  resetCake = () => {
    wrap.classList.remove("split", "cutting");
    hint.textContent = "Tap the cake to cut it 🔪";
    state = "whole";
  };

  function handle() {
    if (state === "cutting") return;
    if (state === "whole") {
      state = "cutting";
      wrap.classList.add("cutting");
      hint.textContent = "Cutting... 🔪";
      setTimeout(() => {
        wrap.classList.add("split");
        hint.textContent = "8 equal slices, one for every wish 🍰 (tap to put it back together)";
        startConfetti(200);
        state = "cut";
      }, 1100);
    } else {
      wrap.classList.remove("split", "cutting");
      hint.textContent = "Tap the cake to cut it 🔪";
      state = "whole";
    }
  }

  wrap.addEventListener("click", handle);
  wrap.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); handle(); }
  });
}

/* ============================================
   FINAL WISH
   ============================================ */
document.getElementById("final-btn").addEventListener("click", (e) => {
  e.currentTarget.classList.add("hidden");
  finalWishEl.classList.remove("hidden");
  setGhost(finalWishEl, CONFIG.finalWish);
  typeText(finalWishEl, 45);
  startConfetti(300);
});

/* ============================================
   CONFETTI
   ============================================ */
const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");
let pieces = [];
let animating = false;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

function startConfetti(count = 150) {
  const colors = ["#ff4d8d", "#ffd166", "#06d6a0", "#118ab2", "#ffffff", "#a18cd1"];
  for (let i = 0; i < count; i++) {
    pieces.push({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * canvas.height * 0.5,
      w: 6 + Math.random() * 8,
      h: 8 + Math.random() * 10,
      color: colors[Math.floor(Math.random() * colors.length)],
      speed: 2 + Math.random() * 4,
      drift: (Math.random() - 0.5) * 2,
      rot: Math.random() * Math.PI,
      rotSpeed: (Math.random() - 0.5) * 0.2
    });
  }
  if (!animating) {
    animating = true;
    requestAnimationFrame(tick);
  }
}

function tick() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  pieces.forEach((p) => {
    p.y += p.speed;
    p.x += p.drift;
    p.rot += p.rotSpeed;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.fillStyle = p.color;
    ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
    ctx.restore();
  });
  pieces = pieces.filter((p) => p.y < canvas.height + 30);
  if (pieces.length) {
    requestAnimationFrame(tick);
  } else {
    animating = false;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
}

// Celebrate: confetti, then straight on to the next page
let celebrating = false;
document.getElementById("confetti-btn").addEventListener("click", () => {
  if (celebrating) return;
  celebrating = true;
  startConfetti(250);
  setTimeout(() => {
    celebrating = false;
    if (currentPage === 0) showPage(1);
  }, 1000);
});

/* Stay unlocked during the same browser session (music then starts with the music button) */
if (sessionStorage.getItem("unlocked") === "yes") unlock();