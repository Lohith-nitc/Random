/* ============================================================
   CONFIGURATION — edit everything below
   ============================================================ */

const CONFIG = {
  HER_NAME: "Narak ki Intern",
  YOUR_NAME: "Swarg ka invitation dene wala",
  NICKNAME: "Sister",
  START_MESSAGE: "Hey...",
  FINAL_MESSAGE: "Happy Raksha Bandhan 🫶",
  INSIDE_JOKE: "placeholder",
  GIFT_NOTE: "Something special for my special sister",

  opening: {
    lines: [
      "WAIT.",
      "We literally just met.",
      "And somehow...",
      "You're getting a Rakhi.",
      "I need to be stopped. 😭",
    ],
    continueBtn: "This is probably a bad idea ",
  },

  question: {
    lines: [
      "Okay, I have one question...",
      "Are we actually doing this?",
    ],
    yesReaction: "Excellent. Questionable decision, but excellent.",
    noReaction: "Fair.",
    committed: "Unfortunately, we're already committed.",
    continueBtn: "Continue anyway ",
  },

  application: {
    title: "OFFICIAL INTERNET SIBLING APPLICATION",
    startBtn: "START APPLICATION",
    sisterReaction: "Interesting choice 👀",
    acceptYes: "Bold. I respect the confidence.",
    acceptConcerns: "Valid. Too late though.",
    approved: {
      title: "APPLICATION APPROVED 🎉",
      line1: "You have acquired an internet brother.",
      line2: "Terms & conditions may apply.",
      line3: "Please note:",
      line4: "You cannot return me.",
    },
    continueBtn: "Continue ",
  },

  ceremony: {
    lines: [
      "Alright.",
      "We've come this far.",
      "Let's make it official.",
    ],
    hint: "Drag the Rakhi onto the wrist 👆",
    successTitle: "RAKHI SUCCESSFULLY INSTALLED.",
    successStatus: "SIBLING STATUS: CONFIRMED.",
    successNote: "Please do not ask how this happened.",
    continueBtn: "Continue ",
  },

  message: {
    teaser: "I definitely did NOT spend too much time making this.",
    openBtn: "Open it 💌",
    letter: `Happy Raksha Bandhan 🫶

Okay so...

It all started randomly when you said,
"Chalo tumhare liye bhi bhejwa deti hu🥰"

I literally took it as a joke 😭

But then you reached out to me through DMs and you were actually serious about it...

and it literally made my day ❤️

I was on cloud 9 😭

And coming to the part when I said that if you ever wanna talk/rant about something, please reach out to me, I was serious about it.

I'll always be there for you. ❤️

Happy Raksha Bandhan 💗

And thanks a lot again :)

— YOUR_NAME`,
    continueBtn: "Continue ",
  },

  terms: {
    title: "VERY IMPORTANT TERMS & CONDITIONS",
    items: [
      "I will tolerate brother jokes.",
      "I accept random messages.",
      "I acknowledge that this decision was questionable.",
      "I understand that my internet brother may be annoying.",
    ],
    acceptBtn: "I ACCEPT",
    result: [
      "Perfect.",
      "Your poor decision has been recorded.",
      "You're officially stuck with me.",
    ],
    continueBtn: "Continue ",
  },

  gift: {
    title: "YOUR RAKHI GIFT",
    subtitle: "Choose your mystery box.",
    outcomes: [
      { emoji: "🍫", title: "Chocolate 🍫", line: "Valid choice. I respect this." },
      { emoji: "💸", title: "Money 💸", line: "WE JUST MET 😭" },
      { emoji: "🎲", title: "Absolutely nothing.", line: "Okay okay, I'll get you something." },
    ],
    received: "Gift request received.",
    continueBtn: "Continue ",
  },

  dontPress: {
    btn: "DO NOT PRESS",
    warned: "I TOLD YOU NOT TO.",
    trapBtn: "Okay, press this one",
    fine: "Fine.",
    happy: "Happy Raksha Bandhan 😭",
    continueBtn: "Continue ",
  },

  finale: {
    lines: [
      "MISSION COMPLETE",
      "Raksha Bandhan successfully celebrated.",
      "Internet sister successfully acquired.",
    ],
    title: "HAPPY RAKSHA BANDHAN 🫶",
    sign: "— YOUR_NAME",
    tag: "Your internet brother",
    footnote: "Built with questionable decisions and too much effort.",
    replayBtn: "Replay this questionable decision",
  },
};

/* ============================================================
   APP — no need to edit below unless extending
   ============================================================ */

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let soundEnabled = false;
let audioCtx = null;
let currentScene = 1;
let giftPicked = false;
let termsChecked = 0;
let rakhiTied = false;

function fillTemplate(str) {
  return str
    .replace(/YOUR_NAME/g, CONFIG.YOUR_NAME)
    .replace(/HER_NAME/g, CONFIG.HER_NAME)
    .replace(/NICKNAME/g, CONFIG.NICKNAME);
}

/* --- Sound system --- */
function initAudio() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx.state === "suspended") audioCtx.resume();
  return audioCtx;
}

function playTone(freq, duration, type = "sine", volume = 0.06, slide = 0) {
  if (!soundEnabled) return;
  try {
    const ctx = initAudio();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    if (slide) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(slide, 40), ctx.currentTime + duration);
    }
    gain.gain.setValueAtTime(volume, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    osc.start();
    osc.stop(ctx.currentTime + duration + 0.02);
  } catch (_) { /* silent */ }
}

const Sounds = {
  click: () => playTone(520, 0.08, "sine", 0.05),
  select: () => { playTone(660, 0.06, "triangle", 0.05); setTimeout(() => playTone(880, 0.08, "triangle", 0.04), 60); },
  reveal: () => { playTone(440, 0.1, "sine", 0.04); setTimeout(() => playTone(554, 0.12, "sine", 0.04), 80); },
  success: () => { playTone(523, 0.1, "triangle", 0.05); setTimeout(() => playTone(659, 0.1, "triangle", 0.05), 90); setTimeout(() => playTone(784, 0.15, "triangle", 0.05), 180); },
  rakhi: () => { playTone(392, 0.12, "sine", 0.05); setTimeout(() => playTone(523, 0.15, "sine", 0.05, 680), 100); },
  gift: () => { playTone(330, 0.08, "square", 0.03); setTimeout(() => playTone(440, 0.1, "square", 0.03), 70); setTimeout(() => playTone(550, 0.12, "square", 0.03), 140); },
  celebration: () => {
    [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => playTone(f, 0.18, "triangle", 0.04), i * 100));
  },
};

function onInteract(fn) {
  return (...args) => {
    if (soundEnabled && !audioCtx) initAudio();
    return fn(...args);
  };
}

/* --- Particles --- */
function initParticles() {
  const canvas = $("#particles");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let w, h, particles = [], burst = [];

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener("resize", resize);

  const count = reducedMotion ? 0 : Math.min(35, Math.floor(w / 28));
  const types = ["✦", "✿", "·"];

  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      size: Math.random() * 7 + 4,
      char: types[i % types.length],
      alpha: Math.random() * 0.35 + 0.12,
    });
  }

  window.particleBurst = (x, y, n = 18) => {
    if (reducedMotion) return;
    for (let i = 0; i < n; i++) {
      burst.push({
        x, y,
        vx: (Math.random() - 0.5) * 5,
        vy: (Math.random() - 0.5) * 5 - 2,
        life: 1,
        size: Math.random() * 6 + 3,
        char: ["✦", "✿", "🪔"][i % 3],
      });
    }
  };

  function draw() {
    ctx.clearRect(0, 0, w, h);
    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0) p.x = w;
      if (p.x > w) p.x = 0;
      if (p.y < 0) p.y = h;
      if (p.y > h) p.y = 0;
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = "#c9a227";
      ctx.font = `${p.size}px serif`;
      ctx.fillText(p.char, p.x, p.y);
    });
    burst = burst.filter((b) => b.life > 0);
    burst.forEach((b) => {
      b.x += b.vx;
      b.y += b.vy;
      b.vy += 0.07;
      b.life -= 0.018;
      ctx.globalAlpha = b.life;
      ctx.fillStyle = "#6b0f1a";
      ctx.font = `${b.size}px serif`;
      ctx.fillText(b.char, b.x, b.y);
    });
    ctx.globalAlpha = 1;
    if (!reducedMotion) requestAnimationFrame(draw);
  }
  if (!reducedMotion) draw();
}

/* --- Confetti --- */
function confettiBurst(intensity = 50) {
  if (reducedMotion) return;
  const layer = $("#confetti-layer");
  const colors = ["#6b0f1a", "#c9a227", "#e8b4b8", "#f5d78e", "#4a0a12"];
  const chars = ["✦", "🎊", "✿", "🌸", "🪔"];
  const cx = window.innerWidth / 2;
  const cy = window.innerHeight / 2;

  for (let i = 0; i < intensity; i++) {
    const el = document.createElement("span");
    el.className = "confetti-piece";
    el.textContent = chars[i % chars.length];
    el.style.cssText = `
      left:${cx}px;top:${cy}px;
      font-size:${8 + Math.random() * 12}px;
      color:${colors[i % colors.length]};
    `;
    layer.appendChild(el);
    const angle = Math.random() * Math.PI * 2;
    const dist = 80 + Math.random() * 220;
    const dx = Math.cos(angle) * dist;
    const dy = Math.sin(angle) * dist + 60;
    const rot = Math.random() * 720;
    requestAnimationFrame(() => {
      el.style.transition = `transform ${1 + Math.random() * 0.6}s ease-out, opacity ${1.2}s ease-out`;
      el.style.transform = `translate(${dx}px, ${dy}px) rotate(${rot}deg)`;
      el.style.opacity = "0";
    });
    setTimeout(() => el.remove(), 2000);
  }
}

function screenGlow(on = true) {
  const glow = $("#screen-glow");
  if (on) {
    glow.classList.add("active");
    setTimeout(() => glow.classList.remove("active"), 800);
  }
}

/* --- Scene manager --- */
function showScene(num) {
  $$(".scene").forEach((s) => {
    const n = parseInt(s.dataset.scene, 10);
    if (n === num) {
      s.hidden = false;
      s.classList.remove("scene-exit");
      requestAnimationFrame(() => s.classList.add("scene-active"));
    } else {
      s.classList.remove("scene-active");
      s.classList.add("scene-exit");
      setTimeout(() => {
        if (parseInt(s.dataset.scene, 10) !== num) s.hidden = true;
        s.classList.remove("scene-exit");
      }, 500);
    }
  });
  currentScene = num;
}

function goToScene(num) {
  Sounds.click();
  showScene(num);
  initScene(num);
}

/* --- Reveal lines helper --- */
function revealLines(container, lines, opts = {}) {
  container.innerHTML = "";
  const delay = opts.delay ?? 700;
  const small = opts.small ?? false;

  return new Promise((resolve) => {
    lines.forEach((text, i) => {
      const p = document.createElement("p");
      p.className = "reveal-line" + (small ? " reveal-line--small" : "");
      p.textContent = fillTemplate(text);
      container.appendChild(p);
      setTimeout(() => {
        p.classList.add("show");
        if (i === 0 || i === lines.length - 1) Sounds.reveal();
      }, reducedMotion ? 0 : i * delay);
    });
    const total = reducedMotion ? 100 : lines.length * delay + 400;
    setTimeout(resolve, total);
  });
}

function showBtn(id) {
  const btn = $(id);
  if (btn) btn.classList.remove("hidden");
}

/* --- Scene initializers --- */
const sceneInited = new Set();

function initScene(num) {
  if (sceneInited.has(num) && num !== 1) return;
  sceneInited.add(num);

  switch (num) {
    case 1: initScene1(); break;
    case 2: initScene2(); break;
    case 3: initScene3(); break;
    case 4: initScene4(); break;
    case 5: initScene5(); break;
    case 6: initScene6(); break;
    case 7: initScene7(); break;
    case 8: initScene8(); break;
    case 9: initScene9(); break;
  }
}

function initScene1() {
  const container = $("#opening-lines");
  const btn = $("#btn-scene-1");
  btn.textContent = CONFIG.opening.continueBtn;
  btn.classList.add("hidden");

  revealLines(container, CONFIG.opening.lines).then(() => showBtn("#btn-scene-1"));

  btn.onclick = onInteract(() => {
    Sounds.select();
    goToScene(2);
  });
}

function initScene2() {
  const container = $("#question-lines");
  const choices = $("#question-choices");
  const reaction = $("#question-reaction");
  const btn = $("#btn-scene-2");
  btn.textContent = CONFIG.question.continueBtn;
  choices.classList.add("hidden");
  reaction.classList.add("hidden");
  btn.classList.add("hidden");

  revealLines(container, CONFIG.question.lines, { small: true }).then(() => {
    choices.classList.remove("hidden");
  });

  choices.querySelectorAll("[data-choice]").forEach((b) => {
    b.onclick = onInteract(() => {
      Sounds.select();
      choices.classList.add("hidden");
      reaction.classList.remove("hidden");
      reaction.innerHTML = `<p>${b.dataset.choice === "yes" ? CONFIG.question.yesReaction : CONFIG.question.noReaction}</p>`;
      setTimeout(() => {
        reaction.innerHTML += `<p><strong>${CONFIG.question.committed}</strong></p>`;
        showBtn("#btn-scene-2");
      }, reducedMotion ? 50 : 900);
    });
  });

  btn.onclick = onInteract(() => goToScene(3));
}

function initScene3() {
  const flow = $("#app-flow");
  const step = $("#app-step");
  const btn = $("#btn-scene-3");
  btn.textContent = CONFIG.application.continueBtn;
  btn.classList.add("hidden");
  step.classList.add("hidden");
  flow.innerHTML = `<button type="button" class="btn btn-primary" id="btn-start-app">${CONFIG.application.startBtn}</button>`;

  const startBtn = $("#btn-start-app");
  startBtn.onclick = onInteract(() => {
    Sounds.click();
    flow.classList.add("hidden");
    step.classList.remove("hidden");
    runAppFlow();
  });

  btn.onclick = onInteract(() => goToScene(4));
}

function runAppFlow() {
  const step = $("#app-step");
  let phase = 0;

  function showQuestion(html) {
    step.innerHTML = html;
  }

  function nextPhase() {
    phase++;
    switch (phase) {
      case 1:
        showQuestion(`
          <p class="app-question">Applicant?</p>
          <p class="app-answer">${CONFIG.HER_NAME}</p>
        `);
        setTimeout(nextPhase, reducedMotion ? 100 : 1200);
        break;
      case 2:
        showQuestion(`
          <p class="app-question">Relationship?</p>
          <div class="app-choices" id="rel-choices">
            <button type="button" class="btn btn-choice btn-choice--alt" data-rel="stranger">Stranger</button>
            <button type="button" class="btn btn-choice btn-choice--alt" data-rel="friend">Friend</button>
            <button type="button" class="btn btn-choice" data-rel="sister">Sister</button>
          </div>
        `);
        $("#rel-choices").querySelectorAll("button").forEach((b) => {
          b.onclick = onInteract(() => {
            Sounds.select();
            const extra = b.dataset.rel === "sister" ? `<p class="app-answer">${CONFIG.application.sisterReaction}</p>` : "";
            showQuestion(`
              <p class="app-question">Relationship?</p>
              <p class="app-answer">${b.textContent}</p>
              ${extra}
            `);
            setTimeout(nextPhase, reducedMotion ? 100 : 1000);
          });
        });
        break;
      case 3:
        showQuestion(`
          <p class="app-question">Do you accept having an internet brother?</p>
          <div class="app-choices" id="accept-choices">
            <button type="button" class="btn btn-choice" data-acc="yes">YES 😌</button>
            <button type="button" class="btn btn-choice btn-choice--alt" data-acc="no">I HAVE CONCERNS 💀</button>
          </div>
        `);
        $("#accept-choices").querySelectorAll("button").forEach((b) => {
          b.onclick = onInteract(() => {
            Sounds.select();
            const msg = b.dataset.acc === "yes" ? CONFIG.application.acceptYes : CONFIG.application.acceptConcerns;
            showQuestion(`
              <p class="app-question">Do you accept having an internet brother?</p>
              <p class="app-answer">${msg}</p>
            `);
            setTimeout(nextPhase, reducedMotion ? 100 : 1000);
          });
        });
        break;
      case 4:
        showQuestion(`
          <div class="app-approved">
            <h3>${CONFIG.application.approved.title}</h3>
            <p>${CONFIG.application.approved.line1}</p>
            <p>${CONFIG.application.approved.line2}</p>
            <p><em>${CONFIG.application.approved.line3}</em></p>
            <p><strong>${CONFIG.application.approved.line4}</strong></p>
          </div>
        `);
        Sounds.success();
        confettiBurst(35);
        if (window.particleBurst) window.particleBurst(window.innerWidth / 2, window.innerHeight / 2, 25);
        showBtn("#btn-scene-3");
        break;
    }
  }

  nextPhase();
}

function initScene4() {
  const container = $("#ceremony-lines");
  const stage = $("#rakhi-stage");
  const success = $("#rakhi-success");
  const btn = $("#btn-scene-4");
  btn.textContent = CONFIG.ceremony.continueBtn;
  stage.classList.add("hidden");
  success.classList.add("hidden");
  btn.classList.add("hidden");
  rakhiTied = false;

  revealLines(container, CONFIG.ceremony.lines, { small: true }).then(() => {
    stage.classList.remove("hidden");
    initRakhiDrag();
  });

  btn.onclick = onInteract(() => goToScene(5));
}

function initRakhiDrag() {
  const rakhi = $("#rakhi-draggable");
  const wristZone = $("#wrist-zone");
  const hint = $("#rakhi-hint");
  const stage = $("#rakhi-stage");
  const success = $("#rakhi-success");

  if (stage._rakhiAbort) stage._rakhiAbort.abort();
  stage._rakhiAbort = new AbortController();
  const { signal } = stage._rakhiAbort;

  hint.textContent = CONFIG.ceremony.hint;
  hint.classList.remove("hidden");
  rakhi.classList.remove("snapped", "dragging");
  rakhi.style.left = "";
  rakhi.style.top = "";
  rakhi.style.transform = "translateX(-50%)";
  wristZone.classList.remove("highlight", "tied");

  const stageRect = () => stage.getBoundingClientRect();

  let dragging = false;
  let offsetX = 0;
  let offsetY = 0;

  function getPoint(e) {
    if (e.touches && e.touches.length) return { x: e.touches[0].clientX, y: e.touches[0].clientY };
    return { x: e.clientX, y: e.clientY };
  }

  function onStart(e) {
    if (rakhiTied) return;
    e.preventDefault();
    dragging = true;
    rakhi.classList.add("dragging");
    const pt = getPoint(e);
    const rect = rakhi.getBoundingClientRect();
    offsetX = pt.x - rect.left - rect.width / 2;
    offsetY = pt.y - rect.top - rect.height / 2;
  }

  function onMove(e) {
    if (!dragging || rakhiTied) return;
    e.preventDefault();
    const pt = getPoint(e);
    const sRect = stageRect();
    const x = pt.x - sRect.left - offsetX;
    const y = pt.y - sRect.top - offsetY;
    rakhi.style.left = `${x}px`;
    rakhi.style.top = `${y}px`;
    rakhi.style.transform = "translate(-50%, -50%)";

    const wRect = wristZone.getBoundingClientRect();
    const rRect = rakhi.getBoundingClientRect();
    const cx = rRect.left + rRect.width / 2;
    const cy = rRect.top + rRect.height / 2;
    const near =
      cx > wRect.left - 30 &&
      cx < wRect.right + 30 &&
      cy > wRect.top - 30 &&
      cy < wRect.bottom + 30;
    wristZone.classList.toggle("highlight", near);
  }

  function onEnd(e) {
    if (!dragging || rakhiTied) return;
    dragging = false;
    rakhi.classList.remove("dragging");
    wristZone.classList.remove("highlight");

    const wRect = wristZone.getBoundingClientRect();
    const rRect = rakhi.getBoundingClientRect();
    const cx = rRect.left + rRect.width / 2;
    const cy = rRect.top + rRect.height / 2;
    const hit =
      cx > wRect.left - 20 &&
      cx < wRect.right + 20 &&
      cy > wRect.top - 20 &&
      cy < wRect.bottom + 20;

    if (hit) snapRakhi();
  }

  function snapRakhi() {
    rakhiTied = true;
    const sRect = stageRect();
    const wRect = wristZone.getBoundingClientRect();
    const targetX = wRect.left + wRect.width / 2 - sRect.left;
    const targetY = wRect.top + wRect.height / 2 - sRect.top - 8;

    rakhi.classList.add("snapped");
    rakhi.style.left = `${targetX}px`;
    rakhi.style.top = `${targetY}px`;
    rakhi.style.transform = "translate(-50%, -50%) scale(0.55)";

    wristZone.classList.add("tied");
    hint.classList.add("hidden");

    Sounds.rakhi();
    Sounds.success();
    screenGlow(true);
    confettiBurst(40);
    if (window.particleBurst) {
      const wr = wristZone.getBoundingClientRect();
      window.particleBurst(wr.left + wr.width / 2, wr.top + wr.height / 2, 30);
    }

    setTimeout(() => {
      stage.classList.add("hidden");
      success.classList.remove("hidden");
      success.innerHTML = `
        <h3>${CONFIG.ceremony.successTitle}</h3>
        <p><strong>${CONFIG.ceremony.successStatus}</strong></p>
        <p>${CONFIG.ceremony.successNote}</p>
      `;
      showBtn("#btn-scene-4");
    }, reducedMotion ? 100 : 800);
  }

  rakhi.addEventListener("mousedown", onStart, { signal });
  rakhi.addEventListener("touchstart", onStart, { passive: false, signal });
  window.addEventListener("mousemove", onMove, { signal });
  window.addEventListener("touchmove", onMove, { passive: false, signal });
  window.addEventListener("mouseup", onEnd, { signal });
  window.addEventListener("touchend", onEnd, { signal });

  rakhi.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      snapRakhi();
    }
  }, { signal });
}

function initScene5() {
  const teaser = $("#message-teaser");
  const env = $("#envelope-btn");
  const letter = $("#letter-card");
  const content = $("#letter-content");
  const btn = $("#btn-scene-5");

  teaser.textContent = CONFIG.message.teaser;
  btn.textContent = CONFIG.message.continueBtn;
  btn.classList.add("hidden");
  env.classList.remove("open");
  env.setAttribute("aria-expanded", "false");
  letter.classList.add("hidden");
  content.textContent = fillTemplate(CONFIG.message.letter);

  env.querySelector(".envelope-label").textContent = CONFIG.message.openBtn;

  env.onclick = onInteract(() => {
    if (env.classList.contains("open")) return;
    env.classList.add("open");
    env.setAttribute("aria-expanded", "true");
    Sounds.reveal();
    setTimeout(() => {
      letter.classList.remove("hidden");
      letter.setAttribute("aria-hidden", "false");
      showBtn("#btn-scene-5");
    }, reducedMotion ? 50 : 650);
  });

  btn.onclick = onInteract(() => goToScene(6));
}

function initScene6() {
  const list = $("#terms-list");
  const acceptBtn = $("#btn-accept-terms");
  const result = $("#terms-result");
  const btn = $("#btn-scene-6");
  termsChecked = 0;

  acceptBtn.textContent = CONFIG.terms.acceptBtn;
  btn.textContent = CONFIG.terms.continueBtn;
  acceptBtn.classList.add("hidden");
  result.classList.add("hidden");
  btn.classList.add("hidden");
  list.innerHTML = "";

  CONFIG.terms.items.forEach((text, i) => {
    const item = document.createElement("button");
    item.type = "button";
    item.className = "term-item";
    item.innerHTML = `<span class="term-checkbox" aria-hidden="true"></span><span>${text}</span>`;
    item.setAttribute("aria-label", `Accept term: ${text}`);
    list.appendChild(item);

    setTimeout(() => item.classList.add("show"), reducedMotion ? 0 : i * 450);

    item.onclick = onInteract(() => {
      if (item.classList.contains("checked")) return;
      item.classList.add("checked");
      item.querySelector(".term-checkbox").textContent = "✓";
      Sounds.click();
      termsChecked++;
      if (termsChecked === CONFIG.terms.items.length) {
        acceptBtn.classList.remove("hidden");
      }
    });
  });

  acceptBtn.onclick = onInteract(() => {
    Sounds.success();
    acceptBtn.classList.add("hidden");
    result.classList.remove("hidden");
    result.innerHTML = CONFIG.terms.result.map((p) => `<p>${p}</p>`).join("");
    showBtn("#btn-scene-6");
  });

  btn.onclick = onInteract(() => goToScene(7));
}

function initScene7() {
  const boxes = $("#gift-boxes");
  const reveal = $("#gift-reveal");
  const btn = $("#btn-scene-7");
  giftPicked = false;

  btn.textContent = CONFIG.gift.continueBtn;
  btn.classList.add("hidden");
  reveal.classList.add("hidden");
  boxes.innerHTML = "";

  CONFIG.gift.outcomes.forEach((outcome, i) => {
    const box = document.createElement("button");
    box.type = "button";
    box.className = "gift-box";
    box.setAttribute("role", "listitem");
    box.textContent = "🎁";
    box.setAttribute("aria-label", `Mystery gift box ${i + 1}`);
    boxes.appendChild(box);

    box.onclick = onInteract(() => {
      if (giftPicked) return;
      giftPicked = true;
      Sounds.gift();
      box.classList.add("opening");
      $$(".gift-box").forEach((b) => { b.disabled = true; });

      setTimeout(() => {
        reveal.classList.remove("hidden");
        reveal.innerHTML = `
          <h3>${outcome.title}</h3>
          <p>${outcome.line}</p>
          <p><em>${CONFIG.gift.received}</em></p>
        `;
        showBtn("#btn-scene-7");
      }, reducedMotion ? 50 : 650);
    });
  });

  btn.onclick = onInteract(() => goToScene(8));
}

function initScene8() {
  const dontBtn = $("#btn-dont-press");
  const result = $("#dont-press-result");
  const btn = $("#btn-scene-8");

  dontBtn.textContent = CONFIG.dontPress.btn;
  btn.textContent = CONFIG.dontPress.continueBtn;
  result.classList.add("hidden");
  btn.classList.add("hidden");
  result.innerHTML = "";

  dontBtn.onclick = onInteract(() => {
    Sounds.select();
    dontBtn.classList.add("hidden");
    result.classList.remove("hidden");
    result.innerHTML = `<p><strong>${CONFIG.dontPress.warned}</strong></p>`;

    setTimeout(() => {
      const trap = document.createElement("button");
      trap.type = "button";
      trap.className = "btn btn-trap";
      trap.textContent = CONFIG.dontPress.trapBtn;
      result.appendChild(trap);

      trap.onclick = onInteract(() => {
        Sounds.celebration();
        confettiBurst(80);
        screenGlow(true);
        if (window.particleBurst) window.particleBurst(window.innerWidth / 2, window.innerHeight / 2, 40);
        trap.remove();
        result.innerHTML = `
          <p>${CONFIG.dontPress.fine}</p>
          <p><strong>${CONFIG.dontPress.happy}</strong></p>
        `;
        showBtn("#btn-scene-8");
      });
    }, reducedMotion ? 50 : 700);
  });

  btn.onclick = onInteract(() => goToScene(9));
}

function initScene9() {
  const container = $("#finale-lines");
  const hero = $("#finale-hero");
  const sign = $("#finale-sign");
  const btn = $("#btn-replay");

  hero.classList.add("hidden");
  btn.classList.add("hidden");
  btn.textContent = CONFIG.finale.replayBtn;

  revealLines(container, CONFIG.finale.lines, { small: true }).then(() => {
    hero.classList.remove("hidden");
    $(".finale-title").textContent = CONFIG.finale.title;
    sign.textContent = fillTemplate(CONFIG.finale.sign);
    $(".finale-tag").textContent = CONFIG.finale.tag;
    $(".finale-footnote").textContent = CONFIG.finale.footnote;

    Sounds.celebration();
    confettiBurst(60);
    if (window.particleBurst) window.particleBurst(window.innerWidth / 2, window.innerHeight / 3, 35);

    showBtn("#btn-replay");
  });

  btn.onclick = onInteract(() => resetExperience());
}

function resetExperience() {
  Sounds.click();
  sceneInited.clear();
  giftPicked = false;
  termsChecked = 0;
  rakhiTied = false;

  $$(".scene-btn, .choice-row, .reaction-box, .app-step, .rakhi-stage, .rakhi-success, .letter-card, .terms-result, .gift-reveal, .dont-press-result, .finale-hero").forEach((el) => {
    el.classList.add("hidden");
  });

  $("#app-flow").classList.remove("hidden");
  $("#btn-dont-press").classList.remove("hidden");

  showScene(1);
  initScene1();
  sceneInited.add(1);
}

function initSoundToggle() {
  const toggle = $("#sound-toggle");
  toggle.addEventListener("click", () => {
    soundEnabled = !soundEnabled;
    toggle.setAttribute("aria-pressed", String(soundEnabled));
    toggle.textContent = soundEnabled ? "🔊" : "🔇";
    toggle.setAttribute("aria-label", soundEnabled ? "Disable sound effects" : "Enable sound effects");
    if (soundEnabled) {
      initAudio();
      Sounds.click();
    }
  });
}

function preventScroll() {
  document.body.addEventListener("touchmove", (e) => {
    const card = e.target.closest(".scene-card");
    if (card && card.scrollHeight > card.clientHeight) {
      return;
    }
    if (!e.target.closest(".letter-paper")) {
      e.preventDefault();
    }
  }, { passive: false });
}

document.addEventListener("DOMContentLoaded", () => {
  initParticles();
  initSoundToggle();
  preventScroll();
  initScene1();
  sceneInited.add(1);
});
