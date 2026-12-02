(() => {
  "use strict";

  const DEFAULTS = {
    recipient: "My Favorite Person",
    age: "25",
    dob: "09:07:2001",
    sender: "Your Biggest Fan",
    subtitle:
      "Here is to another orbit around the sun—filled with unhurried mornings, loud laughter, and bright moments waiting just ahead.",
    letter:
      "Some people make a room brighter just by walking into it; you make an entire year feel warmer just by being part of it.\n\nMay this new chapter bring you bold adventures when you crave motion, soft evenings when you need rest, and people who celebrate you as effortlessly as you show up for everyone else.\n\nKeep shining in your own unmistakable way. The best chapters are still ahead."
  };

  const MEMORY_CARDS = [
    {
      title: "Golden Hour Orbit",
      caption: "For the mornings that start slow and turn unforgettable.",
      bg: "linear-gradient(145deg, #141414 0%, #d94e00 55%, #ff8c1a 100%)",
      svg: `<svg viewBox="0 0 240 200" width="82%" aria-hidden="true">
        <circle cx="120" cy="95" r="46" fill="#ffffff" opacity="0.94"/>
        <circle cx="120" cy="95" r="68" fill="none" stroke="#fff3e0" stroke-opacity="0.45" stroke-dasharray="4 6"/>
        <path d="M20 155 Q80 120 140 148 T225 135 L225 190 L20 190 Z" fill="#111111" opacity="0.82"/>
        <text x="120" y="176" text-anchor="middle" fill="#ff9e44" font-size="11" font-family="monospace" letter-spacing="3">CHAPTER • SUNRISE</text>
      </svg>`
    },
    {
      title: "Electric Conversations",
      caption: "The best stories always happen when time flies.",
      bg: "linear-gradient(145deg, #fff5eb 0%, #ffb36b 65%, #ff6a00 100%)",
      svg: `<svg viewBox="0 0 240 200" width="82%" aria-hidden="true">
        <path d="M138 48 A42 42 0 1 0 164 120 A34 34 0 1 1 138 48 Z" fill="#111111"/>
        <circle cx="62" cy="56" r="3" fill="#ffffff"/>
        <circle cx="88" cy="40" r="2.2" fill="#111111"/>
        <circle cx="185" cy="64" r="2.5" fill="#ffffff"/>
        <circle cx="72" cy="126" r="2.2" fill="#111111"/>
        <text x="120" y="176" text-anchor="middle" fill="#111111" font-size="11" font-family="monospace" letter-spacing="3">ORANGE • SPARK</text>
      </svg>`
    },
    {
      title: "Unfiltered Laughter",
      caption: "Here is to every inside joke still waiting to happen.",
      bg: "linear-gradient(145deg, #1b1b1b 0%, #333333 50%, #ff6a00 100%)",
      svg: `<svg viewBox="0 0 240 200" width="82%" aria-hidden="true">
        <g stroke="#ffffff" stroke-width="2.4" fill="none" stroke-linecap="round">
          <path d="M120 38 L120 142"/>
          <path d="M68 90 L172 90"/>
          <path d="M84 54 L156 126"/>
          <path d="M156 54 L84 126"/>
        </g>
        <circle cx="120" cy="90" r="16" fill="#ff7b1a" stroke="#111111" stroke-width="2"/>
        <text x="120" y="176" text-anchor="middle" fill="#ffffff" font-size="11" font-family="monospace" letter-spacing="3">JOY • FREQUENCY</text>
      </svg>`
    },
    {
      title: "Next Horizon",
      caption: "Wherever this year takes you, cheer loudly for yourself.",
      bg: "linear-gradient(145deg, #ffffff 0%, #ffe1c2 55%, #ff7a18 100%)",
      svg: `<svg viewBox="0 0 240 200" width="82%" aria-hidden="true">
        <polygon points="120,38 142,92 198,96 154,130 168,184 120,152 72,184 86,130 42,96 98,92" fill="none" stroke="#111111" stroke-width="2.8"/>
        <circle cx="120" cy="110" r="11" fill="#ff6a00" stroke="#111111" stroke-width="2"/>
        <text x="120" y="176" text-anchor="middle" fill="#111111" font-size="11" font-family="monospace" letter-spacing="3">NEW • HORIZON</text>
      </svg>`
    }
  ];

  const VOUCHERS = [
    {
      code: "VOUCHER #01",
      title: "Your Choice of Dinner & Dessert",
      desc: "No debating the menu—pick the place, anytime.",
      badge: "REDEEMABLE"
    },
    {
      code: "VOUCHER #02",
      title: "Guilt-Free Cozy Day Pass",
      desc: "Zero chores, maximum snacks, total relaxation.",
      badge: "UNLIMITED"
    },
    {
      code: "VOUCHER #03",
      title: "One Spontaneous Adventure",
      desc: "Coffee run, road trip, or sunset walk on demand.",
      badge: "VIP ACCESS"
    }
  ];

  const TOTAL_STORY_PAGES = 5;
  const PARAM_MAP = {
    to: "recipient",
    age: "age",
    dob: "dob",
    from: "sender",
    sub: "subtitle",
    msg: "letter"
  };

  let currentPage = 0;
  let state = loadState();
  let customPhotoDataUrl = null;
  let deckIndex = 0;
  let isOpeningCurtain = false;
  let dateRollRaf = null;

  // Puzzle progress trackers
  const viewedMemories = new Set([0]);
  let scratchedVoucherCount = 0;

  // DOM References
  const pages = Array.from(document.querySelectorAll(".page-view"));
  const curtain = document.getElementById("curtain");
  const curtainLeft = document.getElementById("curtain-left");
  const curtainRight = document.getElementById("curtain-right");
  const crestCard = document.getElementById("crest-card");
  const openBtn = document.getElementById("open-btn");
  const topbar = document.getElementById("topbar");
  const progressBar = document.getElementById("progress-bar");
  const backBtn = document.getElementById("back-btn");
  const pageIndicator = document.getElementById("page-indicator");
  const dateCounter = document.getElementById("date-counter");
  const dateMonthLabel = document.getElementById("date-month-label");

  // Page 1 Puzzle DOM
  const sparkGrid = document.getElementById("spark-grid");
  const page1TaskStatus = document.getElementById("page1-task-status");
  const nextFrom1Btn = document.getElementById("next-from-1");

  // Page 2 Date Dial Lock DOM
  const dateLockStatus = document.getElementById("date-lock-status");
  const dateVault = document.getElementById("date-vault");
  const dialDayInput = document.getElementById("dial-day-input");
  const dialMonthInput = document.getElementById("dial-month-input");
  const dialYearInput = document.getElementById("dial-year-input");
  const dialCardDay = document.getElementById("dial-card-day");
  const dialCardMonth = document.getElementById("dial-card-month");
  const dialCardYear = document.getElementById("dial-card-year");
  const dialDayBadge = document.getElementById("dial-day-badge");
  const dialMonthBadge = document.getElementById("dial-month-badge");
  const dialYearBadge = document.getElementById("dial-year-badge");
  const peekDateBtn = document.getElementById("peek-date-btn");
  const dateHintPill = document.getElementById("date-hint-pill");
  const resetDateLockBtn = document.getElementById("reset-date-lock-btn");
  const nextFrom2Btn = document.getElementById("next-from-2");

  // Page 3 Memory Deck DOM
  const polaroidDeck = document.getElementById("polaroid-deck");
  const nextCardBtn = document.getElementById("next-card-btn");
  const deckCounter = document.getElementById("deck-counter");
  const page3TaskStatus = document.getElementById("page3-task-status");
  const nextFrom3Btn = document.getElementById("next-from-3");

  // Page 4 Vouchers DOM
  const vouchersList = document.getElementById("vouchers-list");
  const page4TaskStatus = document.getElementById("page4-task-status");
  const nextFrom4Btn = document.getElementById("next-from-4");

  // Page 5 & Topbar DOM
  const musicToggle = document.getElementById("music-toggle");
  const waShareBtn = document.getElementById("wa-share-btn");
  const shareBtn = document.getElementById("share-btn");
  const restartJourneyBtn = document.getElementById("restart-journey-btn");
  const shareFallback = document.getElementById("share-fallback");
  const shareUrlOutput = document.getElementById("share-url-output");
  const shareLocalNote = document.getElementById("share-local-note");
  const manualCopyBtn = document.getElementById("manual-copy-btn");
  const toastEl = document.getElementById("toast");

  // Drawer DOM
  const customizerBackdrop = document.getElementById("customizer-backdrop");
  const openCustomizerBtn = document.getElementById("open-customizer");
  const closeCustomizerBtn = document.getElementById("close-customizer");
  const customizerForm = document.getElementById("customizer-form");
  const inputRecipient = document.getElementById("input-recipient");
  const inputAge = document.getElementById("input-age");
  const inputDob = document.getElementById("input-dob");
  const inputSender = document.getElementById("input-sender");
  const inputSubtitle = document.getElementById("input-subtitle");
  const inputLetter = document.getElementById("input-letter");
  const inputPhoto = document.getElementById("input-photo");
  const copyLinkDrawerBtn = document.getElementById("copy-link-drawer");
  const drawerShareFallback = document.getElementById("drawer-share-fallback");
  const drawerUrlOutput = document.getElementById("drawer-url-output");
  const drawerShareLocalNote = document.getElementById("drawer-share-local-note");
  const drawerManualCopyBtn = document.getElementById("drawer-manual-copy-btn");
  const resetDefaultsBtn = document.getElementById("reset-defaults");

  // ---------------------------------------------------------------------------
  // Self-Drawing Ornamental SVG Flourishes (pathLength="1")
  // ---------------------------------------------------------------------------
  function injectFlourishes() {
    const cornerSvg = `
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <path pathLength="1" d="M8 86 V18 Q8 8 18 8 H86" stroke-width="2.4"/>
        <path pathLength="1" d="M18 62 C18 32 32 18 62 18" stroke-width="1.8"/>
        <circle pathLength="1" cx="24" cy="24" r="5" stroke-width="1.8"/>
      </svg>
    `;
    const emblemSvg = `
      <svg viewBox="0 0 80 80" aria-hidden="true">
        <circle pathLength="1" cx="40" cy="40" r="30" stroke-width="2"/>
        <path pathLength="1" d="M40 8 V72 M8 40 H72" stroke-width="1.5"/>
        <path pathLength="1" d="M22 22 L40 40 L58 22 L40 58 Z" stroke-width="1.8"/>
      </svg>
    `;

    document.querySelectorAll("[data-flourish]").forEach((host) => {
      const kind = host.dataset.flourish;
      host.innerHTML = kind === "emblem" || kind === "cake" ? emblemSvg : cornerSvg;
    });
  }

  // ---------------------------------------------------------------------------
  // State & Compact URL Serialization
  // ---------------------------------------------------------------------------
  function decodeLegacyWish(str) {
    const padded = str.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((str.length + 3) % 4);
    const binary = atob(padded);
    const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
    return JSON.parse(new TextDecoder().decode(bytes));
  }

  function loadState() {
    const next = { ...DEFAULTS };

    try {
      const hash = window.location.hash || "";
      if (hash.startsWith("#wish=")) {
        return { ...next, ...decodeLegacyWish(hash.slice(6)) };
      }

      const rawParams =
        window.location.search && window.location.search.length > 1
          ? window.location.search.slice(1)
          : hash.startsWith("#")
            ? hash.slice(1)
            : "";

      if (rawParams) {
        const params = new URLSearchParams(rawParams);
        for (const [shortKey, stateKey] of Object.entries(PARAM_MAP)) {
          const val = params.get(shortKey);
          if (val !== null && val.trim() !== "") {
            next[stateKey] = val;
          }
        }
      }
    } catch {
      // Ignore malformed URL parameters and fall back to defaults
    }

    return next;
  }

  function buildCompactParams() {
    const params = new URLSearchParams();
    for (const [shortKey, stateKey] of Object.entries(PARAM_MAP)) {
      const currentVal = (state[stateKey] || "").trim();
      if (currentVal && currentVal !== DEFAULTS[stateKey]) {
        params.set(shortKey, currentVal);
      }
    }
    return params.toString();
  }

  function buildShareUrl() {
    const query = buildCompactParams();
    const base = window.location.href.split("#")[0].split("?")[0];
    if (!query) return base;
    return window.location.protocol === "file:" ? `${base}#${query}` : `${base}?${query}`;
  }

  function syncUrlHash() {
    const query = buildCompactParams();
    const relativeTarget = !query
      ? window.location.pathname
      : window.location.protocol === "file:"
        ? `${window.location.pathname}#${query}`
        : `${window.location.pathname}?${query}`;
    try {
      window.history.replaceState(null, "", relativeTarget);
    } catch {
      window.location.hash = query;
    }
  }

  function applyStateToDOM() {
    const recipient = state.recipient.trim() || DEFAULTS.recipient;
    const age = state.age.trim() || DEFAULTS.age;
    const sender = state.sender.trim() || DEFAULTS.sender;
    const subtitle = state.subtitle.trim() || DEFAULTS.subtitle;
    const letter = state.letter.trim() || DEFAULTS.letter;

    document.querySelectorAll('[data-bind="recipient"]').forEach((el) => {
      el.textContent = recipient;
    });
    document.querySelectorAll('[data-bind="recipientUpper"]').forEach((el) => {
      el.textContent = recipient.toUpperCase();
    });
    document.querySelectorAll('[data-bind="age"]').forEach((el) => {
      el.textContent = age;
    });
    document.querySelectorAll('[data-bind="sender"]').forEach((el) => {
      el.textContent = sender;
    });
    document.querySelectorAll('[data-bind="subtitle"]').forEach((el) => {
      el.textContent = subtitle;
    });

    const waxMonogram = document.getElementById("wax-monogram");
    if (waxMonogram) {
      waxMonogram.textContent = recipient.charAt(0).toUpperCase() || "✦";
    }

    const letterEl = document.getElementById("letter-body");
    if (letterEl) {
      letterEl.innerHTML = "";
      letter
        .split(/\n{2,}/)
        .map((p) => p.trim())
        .filter(Boolean)
        .forEach((paragraph) => {
          const p = document.createElement("p");
          p.textContent = paragraph;
          letterEl.appendChild(p);
        });
    }

    if (waShareBtn) {
      const shareText = `✦ Happy Birthday, ${recipient}! Open your glowing keepsake: ${buildShareUrl()}`;
      waShareBtn.href = `https://wa.me/?text=${encodeURIComponent(shareText)}`;
    }

    if (dateHintPill) {
      const target = getDobTarget();
      dateHintPill.textContent = `TARGET: ${String(target.day).padStart(2, "0")} : ${String(target.month).padStart(2, "0")} : ${target.year}`;
    }

    document.title = `Happy Birthday, ${recipient} — Sunburst Keepsake`;
  }

  function syncFormFromState() {
    inputRecipient.value = state.recipient;
    inputAge.value = state.age;
    if (inputDob) inputDob.value = state.dob || DEFAULTS.dob;
    inputSender.value = state.sender;
    inputSubtitle.value = state.subtitle;
    inputLetter.value = state.letter;
  }

  function animateDateCounter() {
    if (!dateCounter) return;
    cancelAnimationFrame(dateRollRaf);
    const targetDay = new Date().getDate();
    const startTime = performance.now();
    const duration = 680;

    function tick(now) {
      const t = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const val = Math.max(1, Math.round(eased * targetDay));
      dateCounter.textContent = String(val).padStart(2, "0");
      if (t < 1) {
        dateRollRaf = requestAnimationFrame(tick);
      }
    }
    dateRollRaf = requestAnimationFrame(tick);
  }

  // ---------------------------------------------------------------------------
  // Single-Page Step Navigation + Curtain / SVG Draw / Blur Reveal
  // ---------------------------------------------------------------------------
  function showPage(targetPage) {
    const clamped = Math.max(0, Math.min(TOTAL_STORY_PAGES, targetPage));
    currentPage = clamped;

    pages.forEach((section) => {
      const pageNum = Number(section.dataset.page);
      const active = pageNum === clamped;
      section.hidden = !active;
      if (!active) {
        section.classList.remove("is-in");
        section.querySelectorAll(".fl").forEach((el) => el.classList.remove("go"));
      }
    });

    if (progressBar) {
      progressBar.style.width = clamped === 0 ? "0%" : `${(clamped / TOTAL_STORY_PAGES) * 100}%`;
    }

    if (clamped === 0) {
      document.body.classList.add("lock");
      topbar.hidden = true;
      isOpeningCurtain = false;
      if (curtain) {
        curtain.hidden = false;
        curtain.classList.remove("open");
      }
      if (crestCard) {
        crestCard.classList.remove("burst");
        crestCard.style.transform = "";
      }
      if (curtainLeft) curtainLeft.style.transform = "";
      if (curtainRight) curtainRight.style.transform = "";
      requestAnimationFrame(() => {
        if (curtain) {
          curtain.querySelectorAll(".fl").forEach((el) => el.classList.add("go"));
        }
      });
    } else {
      document.body.classList.remove("lock");
      if (curtain) {
        curtain.classList.add("open");
        curtain.hidden = true;
      }
      topbar.hidden = false;
      pageIndicator.textContent = `${String(clamped).padStart(2, "0")} / ${String(TOTAL_STORY_PAGES).padStart(2, "0")}`;

      const activeSection = pages.find((section) => Number(section.dataset.page) === clamped);
      if (activeSection) {
        requestAnimationFrame(() => {
          activeSection.classList.add("is-in");
          activeSection.querySelectorAll(".fl").forEach((el) => el.classList.add("go"));
        });
      }
      if (clamped === 1) {
        animateDateCounter();
      }
    }

    if (clamped === 4) {
      requestAnimationFrame(() => initVouchers());
    }

    window.scrollTo({ top: 0, behavior: "instant" });
  }

  document.addEventListener("click", (e) => {
    const nextBtn = e.target.closest(".stage-next-btn");
    if (!nextBtn || nextBtn.disabled) return;
    const nextPage = Number(nextBtn.dataset.nextPage);
    if (!Number.isNaN(nextPage)) {
      soundEngine.playBell(659.25, 0.3, 0.045);
      showPage(nextPage);
    }
  });

  backBtn.addEventListener("click", () => {
    if (currentPage > 0) {
      soundEngine.playBell(493.88, 0.25, 0.04);
      showPage(currentPage - 1);
    }
  });

  function resetAllStages() {
    // Stage 1: Reset spark cards back to hidden state
    sparkGrid.querySelectorAll(".spark-card").forEach((card) => {
      card.classList.remove("is-revealed");
      const label = card.querySelector(".spark-label");
      if (label) label.textContent = "Tap to reveal";
    });
    updatePage1Puzzle();

    // Stage 2: Reset Glowing Date Dial Lock
    if (typeof resetDateLock === "function") {
      resetDateLock(true);
    }

    // Stage 3: Reset Polaroid memory deck back to card 1
    deckIndex = 0;
    viewedMemories.clear();
    viewedMemories.add(0);
    renderPolaroidDeck();

    // Stage 4: Reset scratch vouchers back to sealed foil
    vouchersBuilt = false;
    scratchedVoucherCount = 0;
    if (vouchersList) vouchersList.innerHTML = "";
    updatePage4Puzzle();
  }

  restartJourneyBtn.addEventListener("click", () => {
    soundEngine.playBell(523.25, 0.3, 0.045);
    resetAllStages();
    showToast("All stages reset — enjoy the replay!");
    showPage(0);
  });

  // ---------------------------------------------------------------------------
  // Toast Utility
  // ---------------------------------------------------------------------------
  let toastTimer = null;
  function showToast(message) {
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 3000);
  }

  // ---------------------------------------------------------------------------
  // Robust Clipboard Copy
  // ---------------------------------------------------------------------------
  async function writeTextToClipboard(text) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch {
        // Fall through to execCommand fallback
      }
    }

    const helper = document.createElement("textarea");
    helper.value = text;
    helper.setAttribute("readonly", "");
    helper.style.position = "fixed";
    helper.style.top = "-9999px";
    helper.style.left = "-9999px";
    document.body.appendChild(helper);
    helper.focus();
    helper.select();
    helper.setSelectionRange(0, helper.value.length);

    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch {
      ok = false;
    }
    document.body.removeChild(helper);
    return ok;
  }

  function updateLocalHostHint(noteEl) {
    const host = window.location.hostname;
    const isLocalOnly =
      window.location.protocol === "file:" ||
      host === "127.0.0.1" ||
      host === "localhost" ||
      host === "::1";

    if (isLocalOnly) {
      noteEl.textContent =
        "Note: 127.0.0.1 / localhost / file links only work on this PC. Host this folder on GitHub Pages, Cloudflare Pages, or Vercel for a clean watermark-free public link.";
      noteEl.hidden = false;
    } else {
      noteEl.hidden = true;
    }
  }

  async function copyShareUrl(targetSource = "letter") {
    syncUrlHash();
    const url = buildShareUrl();

    if (targetSource === "drawer") {
      drawerUrlOutput.value = url;
      drawerShareFallback.hidden = false;
      updateLocalHostHint(drawerShareLocalNote);
    } else {
      shareUrlOutput.value = url;
      shareFallback.hidden = false;
      updateLocalHostHint(shareLocalNote);
    }

    const copied = await writeTextToClipboard(url);
    if (copied) {
      showToast("Compact shareable link copied!");
    } else {
      const activeInput = targetSource === "drawer" ? drawerUrlOutput : shareUrlOutput;
      activeInput.focus();
      activeInput.select();
      showToast("Link generated below — press Copy or Ctrl+C!");
    }
  }

  // ---------------------------------------------------------------------------
  // Web Audio Music Box & Sound Effects
  // ---------------------------------------------------------------------------
  const soundEngine = (() => {
    let ctx = null;
    let isPlaying = false;
    let stopRequested = false;
    let scheduledTimers = [];

    const MELODY = [
      [261.63, 0.75], [261.63, 0.25], [293.66, 1], [261.63, 1], [349.23, 1], [329.63, 2],
      [261.63, 0.75], [261.63, 0.25], [293.66, 1], [261.63, 1], [392.0, 1], [349.23, 2],
      [261.63, 0.75], [261.63, 0.25], [523.25, 1], [440.0, 1], [349.23, 1], [329.63, 1], [293.66, 1.5],
      [466.16, 0.75], [466.16, 0.25], [440.0, 1], [349.23, 1], [392.0, 1], [349.23, 2.2]
    ];

    function ensureContext() {
      if (!ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        ctx = new AudioCtx();
      }
      if (ctx.state === "suspended") {
        ctx.resume();
      }
      return ctx;
    }

    function playBell(freq, durationSec = 0.5, volume = 0.08) {
      const audio = ensureContext();
      if (!audio) return;

      const now = audio.currentTime;
      const osc = audio.createOscillator();
      const overtone = audio.createOscillator();
      const gain = audio.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now);

      overtone.type = "triangle";
      overtone.frequency.setValueAtTime(freq * 2, now);

      const overtoneGain = audio.createGain();
      overtoneGain.gain.setValueAtTime(0.18, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

      osc.connect(gain);
      overtone.connect(overtoneGain);
      overtoneGain.connect(gain);
      gain.connect(audio.destination);

      osc.start(now);
      overtone.start(now);
      osc.stop(now + durationSec + 0.05);
      overtone.stop(now + durationSec + 0.05);
    }

    function playChime() {
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
        setTimeout(() => playBell(freq, 0.65, 0.06), idx * 90);
      });
    }

    function playCurtainBell() {
      const audio = ensureContext();
      if (!audio) return;
      [392.0, 523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
        setTimeout(() => playBell(freq, 0.9, 0.055), idx * 70);
      });
    }

    function setMusicButtonState(playing) {
      if (!musicToggle) return;
      musicToggle.setAttribute("aria-pressed", playing ? "true" : "false");
      musicToggle.setAttribute("aria-label", playing ? "Pause birthday music" : "Play birthday music");
      const labelSpan = musicToggle.querySelector(".btn-text");
      const iconSpan = musicToggle.querySelector(".btn-icon");
      if (labelSpan) {
        labelSpan.textContent = playing ? "Playing ♪" : "Music Box";
      } else if (iconSpan) {
        iconSpan.textContent = playing ? "✕" : "♪";
      } else {
        musicToggle.textContent = playing ? "✕" : "♪";
      }
    }

    function stopMelody() {
      stopRequested = true;
      isPlaying = false;
      scheduledTimers.forEach((id) => clearTimeout(id));
      scheduledTimers = [];
      setMusicButtonState(false);
    }

    function playMelody() {
      if (isPlaying) {
        stopMelody();
        return;
      }
      stopRequested = false;
      isPlaying = true;
      setMusicButtonState(true);

      try {
        ensureContext();
      } catch {
        // Continue state toggle even if audio hardware is unavailable
      }

      const beatMs = 420;
      let elapsed = 0;

      MELODY.forEach(([freq, beats]) => {
        const id = setTimeout(() => {
          if (!stopRequested) {
            try {
              playBell(freq, Math.max(0.45, beats * 0.48), 0.075);
            } catch {
              // Ignore audio errors in restricted contexts
            }
          }
        }, elapsed);
        scheduledTimers.push(id);
        elapsed += beats * beatMs;
      });

      const endId = setTimeout(() => {
        if (!stopRequested) {
          stopMelody();
        }
      }, elapsed + 400);
      scheduledTimers.push(endId);
    }

    return { playBell, playChime, playCurtainBell, playMelody, stopMelody, get isPlaying() { return isPlaying; } };
  })();

  // ---------------------------------------------------------------------------
  // Ambient White-Theme Orange Embers & Dark Motes Canvas
  // ---------------------------------------------------------------------------
  const skyCanvas = document.getElementById("sky-canvas");
  const skyCtx = skyCanvas.getContext("2d");
  let motes = [];
  let pointer = { x: 0.5, y: 0.5 };

  function initSky() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    skyCanvas.width = window.innerWidth * dpr;
    skyCanvas.height = window.innerHeight * dpr;
    skyCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = Math.min(90, Math.floor((window.innerWidth * window.innerHeight) / 15000));
    motes = Array.from({ length: count }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: Math.random() * 3.2 + 1.2,
      depth: Math.random() * 0.8 + 0.2,
      phase: Math.random() * Math.PI * 2,
      speed: Math.random() * 0.02 + 0.008,
      isOrange: Math.random() < 0.72
    }));
  }

  function renderSky() {
    skyCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    const offsetX = (pointer.x - 0.5) * 20;
    const offsetY = (pointer.y - 0.5) * 20;

    for (const m of motes) {
      m.phase += m.speed;
      const alpha = 0.22 + 0.48 * (0.5 + 0.5 * Math.sin(m.phase));
      const x = m.x + offsetX * m.depth;
      const y = m.y + offsetY * m.depth;

      skyCtx.save();
      skyCtx.beginPath();
      skyCtx.arc(x, y, m.r, 0, Math.PI * 2);
      if (m.isOrange) {
        skyCtx.shadowColor = "rgba(255, 106, 0, 0.65)";
        skyCtx.shadowBlur = 12;
        skyCtx.fillStyle = `rgba(255, 106, 0, ${alpha})`;
      } else {
        skyCtx.fillStyle = `rgba(17, 17, 17, ${alpha * 0.35})`;
      }
      skyCtx.fill();
      skyCtx.restore();
    }
    requestAnimationFrame(renderSky);
  }

  // ---------------------------------------------------------------------------
  // Fireworks & Confetti FX Canvas (Tap Anywhere on Screen)
  // ---------------------------------------------------------------------------
  const fxCanvas = document.getElementById("fx-canvas");
  const fxCtx = fxCanvas.getContext("2d");
  let particles = [];
  const FX_COLORS = ["#ff6a00", "#ff9933", "#111111", "#ffb86b", "#d94e00", "#ffd5a6"];

  function resizeFx() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    fxCanvas.width = window.innerWidth * dpr;
    fxCanvas.height = window.innerHeight * dpr;
    fxCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function launchBurst(originX, originY, count = 52) {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 6.5 + 2.2;
      const isRibbon = Math.random() < 0.45;
      particles.push({
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.8,
        gravity: isRibbon ? 0.08 : 0.11,
        drag: 0.985,
        size: isRibbon ? Math.random() * 6 + 4 : Math.random() * 3.8 + 1.8,
        color: FX_COLORS[Math.floor(Math.random() * FX_COLORS.length)],
        alpha: 1,
        decay: Math.random() * 0.013 + 0.009,
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.18,
        isRibbon
      });
    }
  }

  function launchGrandFireworks() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    [
      [w * 0.25, h * 0.35],
      [w * 0.72, h * 0.28],
      [w * 0.5, h * 0.22],
      [w * 0.35, h * 0.52],
      [w * 0.68, h * 0.48]
    ].forEach(([x, y], idx) => {
      setTimeout(() => launchBurst(x, y, 70), idx * 190);
    });
  }

  function renderFx() {
    fxCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.vx *= p.drag;
      p.vy = p.vy * p.drag + p.gravity;
      p.x += p.vx;
      p.y += p.vy;
      p.rotation += p.vRot;
      p.alpha -= p.decay;

      if (p.alpha <= 0) {
        particles.splice(i, 1);
        continue;
      }

      fxCtx.save();
      fxCtx.globalAlpha = Math.max(0, p.alpha);
      fxCtx.translate(p.x, p.y);
      fxCtx.rotate(p.rotation);
      fxCtx.fillStyle = p.color;

      if (p.isRibbon) {
        fxCtx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size * 0.55);
      } else {
        fxCtx.beginPath();
        fxCtx.arc(0, 0, p.size, 0, Math.PI * 2);
        fxCtx.fill();
      }
      fxCtx.restore();
    }

    requestAnimationFrame(renderFx);
  }

  // Firework burst whenever tapping/clicking on the screen (excluding inputs & scratch foil)
  document.addEventListener("pointerdown", (e) => {
    if (e.target.closest("input, textarea, .drawer, canvas.scratch-canvas")) return;
    launchBurst(e.clientX, e.clientY, 44);
  });

  // ---------------------------------------------------------------------------
  // STAGE 0: 3D Curtain Drag/Swipe, Pointer Tilt & Reveal
  // ---------------------------------------------------------------------------
  function openCurtain() {
    if (isOpeningCurtain || currentPage !== 0) return;
    isOpeningCurtain = true;
    if (crestCard) crestCard.classList.add("burst");
    if (curtain) curtain.classList.add("open");
    soundEngine.playCurtainBell();
    launchGrandFireworks();

    setTimeout(() => {
      showPage(1);
    }, 850);
  }

  if (openBtn) {
    openBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      openCurtain();
    });
  }

  if (curtain) {
    let dragStartX = null;
    let dragging = false;

    curtain.addEventListener("pointermove", (e) => {
      if (currentPage !== 0 || isOpeningCurtain) return;
      if (crestCard) {
        if (e.target.closest("button")) {
          crestCard.style.transform = "";
        } else {
          const nx = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
          const ny = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
          crestCard.style.transform = `perspective(900px) rotateX(${(-ny * 6).toFixed(2)}deg) rotateY(${(nx * 7).toFixed(2)}deg)`;
        }
      }
      if (dragging && dragStartX !== null) {
        const dx = Math.abs(e.clientX - dragStartX);
        const progress = Math.min(1, dx / 110);
        if (curtainLeft) curtainLeft.style.transform = `translateX(${-progress * 32}%) rotateY(${progress * 10}deg)`;
        if (curtainRight) curtainRight.style.transform = `translateX(${progress * 32}%) rotateY(${-progress * 10}deg)`;
        if (dx > 78) {
          dragging = false;
          dragStartX = null;
          openCurtain();
        }
      }
    });

    curtain.addEventListener("pointerdown", (e) => {
      if (currentPage !== 0 || isOpeningCurtain || e.target.closest("button")) return;
      dragging = true;
      dragStartX = e.clientX;
    });

    const resetCurtainDrag = () => {
      if (!dragging || isOpeningCurtain) return;
      dragging = false;
      dragStartX = null;
      if (curtainLeft) curtainLeft.style.transform = "";
      if (curtainRight) curtainRight.style.transform = "";
    };

    window.addEventListener("pointerup", resetCurtainDrag);
    window.addEventListener("pointercancel", resetCurtainDrag);

    curtain.addEventListener("keydown", (e) => {
      if ((e.key === "Enter" || e.key === " ") && currentPage === 0) {
        e.preventDefault();
        openCurtain();
      }
    });
  }

  // ---------------------------------------------------------------------------
  // PAGE 1: 4-Card Unlock Puzzle
  // ---------------------------------------------------------------------------
  function updatePage1Puzzle() {
    const total = sparkGrid.querySelectorAll(".spark-card").length;
    const revealed = sparkGrid.querySelectorAll(".spark-card.is-revealed").length;

    if (revealed < total) {
      page1TaskStatus.classList.remove("is-complete");
      page1TaskStatus.textContent = `TASK 01 • TAP ALL 4 CARDS TO UNLOCK NEXT STAGE (${revealed} / ${total})`;
      nextFrom1Btn.disabled = true;
      nextFrom1Btn.querySelector("span").textContent = `Unlock all 4 cards to continue (${revealed}/${total})`;
    } else {
      page1TaskStatus.classList.add("is-complete");
      page1TaskStatus.textContent = "TASK 01 COMPLETE • NEXT STAGE UNLOCKED ✦";
      nextFrom1Btn.disabled = false;
      nextFrom1Btn.querySelector("span").textContent = "Continue to Date Lock →";
    }
  }

  sparkGrid.addEventListener("click", (e) => {
    const card = e.target.closest(".spark-card");
    if (!card || card.classList.contains("is-revealed")) return;

    card.classList.add("is-revealed");
    card.querySelector(".spark-label").textContent = card.dataset.message;
    soundEngine.playBell(659.25 + Math.random() * 220, 0.45, 0.06);

    const rect = card.getBoundingClientRect();
    launchBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 30);
    updatePage1Puzzle();
  });

  // ---------------------------------------------------------------------------
  // PAGE 2: Glowing Birthday Date Dial Lock (Default 09 : 07 : 2001)
  // ---------------------------------------------------------------------------
  let dialValues = { day: 7, month: 5, year: 1999 };
  let dateLockUnlocked = false;
  let prevDialMatches = { day: false, month: false, year: false };

  function normalizeDobString(raw) {
    const t = getDobTargetFromRaw(raw);
    return `${String(t.day).padStart(2, "0")}:${String(t.month).padStart(2, "0")}:${t.year}`;
  }

  function getDobTargetFromRaw(raw) {
    const parts = String(raw || DEFAULTS.dob)
      .trim()
      .split(/[:/\-.]+/)
      .map((p) => parseInt(p, 10));
    if (parts.length === 3 && parts.every((n) => !Number.isNaN(n))) {
      return {
        day: Math.min(31, Math.max(1, parts[0])),
        month: Math.min(12, Math.max(1, parts[1])),
        year: Math.min(2099, Math.max(1900, parts[2]))
      };
    }
    return { day: 9, month: 7, year: 2001 };
  }

  function getDobTarget() {
    return getDobTargetFromRaw(state.dob);
  }

  function getScrambledStart(target) {
    return {
      day: target.day > 2 ? target.day - 2 : target.day + 2,
      month: target.month > 2 ? target.month - 2 : target.month + 2,
      year: target.year > 1952 ? target.year - 2 : target.year + 2
    };
  }

  function syncDialUi(shouldCelebrate = false) {
    if (!dialDayInput || !dialMonthInput || !dialYearInput) return;
    const target = getDobTarget();

    dialDayInput.value = String(dialValues.day).padStart(2, "0");
    dialMonthInput.value = String(dialValues.month).padStart(2, "0");
    dialYearInput.value = String(dialValues.year).padStart(4, "0");

    const dayMatched = dialValues.day === target.day;
    const monthMatched = dialValues.month === target.month;
    const yearMatched = dialValues.year === target.year;

    dialCardDay?.classList.toggle("is-matched", dayMatched);
    dialCardMonth?.classList.toggle("is-matched", monthMatched);
    dialCardYear?.classList.toggle("is-matched", yearMatched);

    if (dialDayBadge) dialDayBadge.textContent = dayMatched ? "LOCKED ✓" : "ADJUST";
    if (dialMonthBadge) dialMonthBadge.textContent = monthMatched ? "LOCKED ✓" : "ADJUST";
    if (dialYearBadge) dialYearBadge.textContent = yearMatched ? "LOCKED ✓" : "ADJUST";

    if (shouldCelebrate) {
      if ((dayMatched && !prevDialMatches.day) || (monthMatched && !prevDialMatches.month) || (yearMatched && !prevDialMatches.year)) {
        soundEngine.playBell(880, 0.32, 0.05);
      }
    }
    prevDialMatches = { day: dayMatched, month: monthMatched, year: yearMatched };

    const alignedCount = [dayMatched, monthMatched, yearMatched].filter(Boolean).length;
    if (alignedCount < 3) {
      dateLockUnlocked = false;
      dateLockStatus.classList.remove("is-complete");
      dateLockStatus.textContent = `${alignedCount} / 3 dials aligned — dial DD : MM : YYYY`;
      nextFrom2Btn.disabled = true;
      nextFrom2Btn.querySelector("span").textContent = `Align all 3 dials to continue (${alignedCount}/3)`;
    } else {
      dateLockStatus.classList.add("is-complete");
      const formattedTarget = `${String(target.day).padStart(2, "0")} : ${String(target.month).padStart(2, "0")} : ${target.year}`;
      dateLockStatus.textContent = `Date Lock Unlocked • ${formattedTarget} ✦`;
      nextFrom2Btn.disabled = false;
      nextFrom2Btn.querySelector("span").textContent = "Continue to Memories →";

      if (shouldCelebrate && !dateLockUnlocked) {
        dateLockUnlocked = true;
        soundEngine.playChime();
        launchGrandFireworks();
      }
    }
  }

  function resetDateLock(hideHint = false) {
    const target = getDobTarget();
    dialValues = getScrambledStart(target);
    dateLockUnlocked = false;
    prevDialMatches = { day: false, month: false, year: false };
    if (hideHint && dateHintPill) {
      dateHintPill.hidden = true;
      if (peekDateBtn) peekDateBtn.querySelector("span").textContent = "Show Target Date";
    }
    syncDialUi(false);
  }

  function stepDial(key, delta) {
    if (key === "day") {
      dialValues.day = ((dialValues.day - 1 + delta + 31) % 31) + 1;
    } else if (key === "month") {
      dialValues.month = ((dialValues.month - 1 + delta + 12) % 12) + 1;
    } else if (key === "year") {
      const nextYear = dialValues.year + delta;
      dialValues.year = nextYear < 1900 ? 2099 : nextYear > 2099 ? 1900 : nextYear;
    }
    soundEngine.playBell(540 + delta * 40, 0.14, 0.03);
    syncDialUi(true);
  }

  if (dateVault) {
    dateVault.addEventListener("click", (e) => {
      const btn = e.target.closest(".dial-btn");
      if (!btn) return;
      const key = btn.dataset.dial;
      const delta = Number(btn.dataset.delta);
      if (key && !Number.isNaN(delta)) {
        stepDial(key, delta);
      }
    });

    const handleDialDirectInput = (key, inputEl, min, max) => {
      if (!inputEl) return;
      inputEl.addEventListener("change", () => {
        const parsed = parseInt(inputEl.value.replace(/\D/g, ""), 10);
        if (!Number.isNaN(parsed)) {
          dialValues[key] = Math.min(max, Math.max(min, parsed));
        }
        syncDialUi(true);
      });
      inputEl.addEventListener("keydown", (e) => {
        if (e.key === "ArrowUp") {
          e.preventDefault();
          stepDial(key, 1);
        } else if (e.key === "ArrowDown") {
          e.preventDefault();
          stepDial(key, -1);
        } else if (e.key === "Enter") {
          e.preventDefault();
          inputEl.blur();
        }
      });
    };

    handleDialDirectInput("day", dialDayInput, 1, 31);
    handleDialDirectInput("month", dialMonthInput, 1, 12);
    handleDialDirectInput("year", dialYearInput, 1900, 2099);
  }

  if (peekDateBtn && dateHintPill) {
    peekDateBtn.addEventListener("click", () => {
      const nextHidden = !dateHintPill.hidden;
      dateHintPill.hidden = nextHidden;
      peekDateBtn.querySelector("span").textContent = nextHidden ? "Show Target Date" : "Hide Target Date";
    });
  }

  if (resetDateLockBtn) {
    resetDateLockBtn.addEventListener("click", () => {
      resetDateLock(false);
      soundEngine.playBell(440, 0.25, 0.04);
    });
  }

  // ---------------------------------------------------------------------------
  // PAGE 3: Interactive Polaroid Deck Puzzle
  // ---------------------------------------------------------------------------
  function updatePage3Puzzle() {
    const total = MEMORY_CARDS.length;
    const viewed = viewedMemories.size;
    if (viewed < total) {
      page3TaskStatus.classList.remove("is-complete");
      page3TaskStatus.textContent = `VIEWED ${viewed} / ${total} MEMORIES`;
      nextFrom3Btn.disabled = true;
      nextFrom3Btn.querySelector("span").textContent = `View all 4 memories to continue (${viewed}/${total})`;
    } else {
      page3TaskStatus.classList.add("is-complete");
      page3TaskStatus.textContent = "ALL 4 MEMORIES VIEWED • UNLOCKED ✦";
      nextFrom3Btn.disabled = false;
      nextFrom3Btn.querySelector("span").textContent = "Continue to Vouchers →";
    }
  }

  function renderPolaroidDeck() {
    polaroidDeck.innerHTML = "";
    const cards = MEMORY_CARDS.map((card, idx) => {
      if (idx === 0 && customPhotoDataUrl) {
        return {
          ...card,
          title: `For ${state.recipient}`,
          caption: "Your custom keepsake memory.",
          customImg: customPhotoDataUrl
        };
      }
      return card;
    });

    cards.forEach((card, idx) => {
      const pos = (idx - deckIndex + cards.length) % cards.length;
      const el = document.createElement("article");
      el.className = "polaroid-card";
      el.dataset.pos = String(pos);
      el.innerHTML = `
        <div class="polaroid-art" style="background: ${card.bg};">
          ${card.customImg ? `<img src="${card.customImg}" alt="${escapeHtml(card.title)}" />` : card.svg}
        </div>
        <div class="polaroid-caption">
          <strong>${escapeHtml(card.title)}</strong>
          <span>${escapeHtml(card.caption)}</span>
        </div>
      `;
      el.addEventListener("click", advanceDeck);
      polaroidDeck.appendChild(el);
    });

    deckCounter.textContent = `${String(deckIndex + 1).padStart(2, "0")} / ${String(cards.length).padStart(2, "0")}`;
    updatePage3Puzzle();
  }

  function advanceDeck() {
    deckIndex = (deckIndex + 1) % MEMORY_CARDS.length;
    viewedMemories.add(deckIndex);
    soundEngine.playBell(783.99, 0.25, 0.04);
    renderPolaroidDeck();
  }

  nextCardBtn.addEventListener("click", advanceDeck);

  // ---------------------------------------------------------------------------
  // PAGE 4: Scratch-Off Glowing Orange Vouchers Puzzle
  // ---------------------------------------------------------------------------
  let vouchersBuilt = false;

  function updatePage4Puzzle() {
    const total = VOUCHERS.length;
    if (scratchedVoucherCount < total) {
      page4TaskStatus.classList.remove("is-complete");
      page4TaskStatus.textContent = `SCRATCHED ${scratchedVoucherCount} / ${total} CARDS`;
      nextFrom4Btn.disabled = true;
      nextFrom4Btn.querySelector("span").textContent = `Scratch all 3 cards to continue (${scratchedVoucherCount}/${total})`;
    } else {
      page4TaskStatus.classList.add("is-complete");
      page4TaskStatus.textContent = "ALL 3 CARDS SCRATCHED • FINAL LETTER UNLOCKED ✦";
      nextFrom4Btn.disabled = false;
      nextFrom4Btn.querySelector("span").textContent = "Open Final Letter →";
    }
  }

  function initVouchers() {
    if (!vouchersBuilt) {
      vouchersBuilt = true;
      vouchersList.innerHTML = "";

      VOUCHERS.forEach((v) => {
        const card = document.createElement("div");
        card.className = "voucher-card";
        card.innerHTML = `
          <div class="voucher-reveal">
            <div class="voucher-reveal-info">
              <small class="mono-label">${v.code}</small>
              <h3>${v.title}</h3>
              <p>${v.desc}</p>
            </div>
            <span class="voucher-badge mono-label">${v.badge}</span>
          </div>
          <canvas class="scratch-canvas" aria-label="Scratch off to reveal ${v.title}"></canvas>
        `;
        vouchersList.appendChild(card);

        const canvas = card.querySelector(".scratch-canvas");
        setupScratchCanvas(card, canvas);
      });
      updatePage4Puzzle();
    } else {
      vouchersList.querySelectorAll(".voucher-card:not(.is-scratched) .scratch-canvas").forEach((canvas) => {
        if (canvas.width === 0 && typeof canvas._repaintFoil === "function") {
          canvas._repaintFoil();
        }
      });
    }
  }

  function setupScratchCanvas(card, canvas) {
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    let scratching = false;
    let cleared = false;

    function paintFoil() {
      const rect = card.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      canvas.width = rect.width;
      canvas.height = rect.height;

      const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      grad.addColorStop(0, "#ff9933");
      grad.addColorStop(0.5, "#ff6a00");
      grad.addColorStop(1, "#e05200");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.strokeStyle = "rgba(255, 255, 255, 0.24)";
      ctx.lineWidth = 2;
      for (let x = -canvas.height; x < canvas.width + canvas.height; x += 18) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x + canvas.height, canvas.height);
        ctx.stroke();
      }

      ctx.fillStyle = "#111111";
      ctx.font = "700 13px 'JetBrains Mono', monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("✦ SCRATCH ORANGE FOIL TO REVEAL ✦", canvas.width / 2, canvas.height / 2);
    }

    canvas._repaintFoil = paintFoil;

    function scratchAt(clientX, clientY) {
      if (cleared) return;
      const rect = canvas.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;

      ctx.globalCompositeOperation = "destination-out";
      ctx.beginPath();
      ctx.arc(x, y, 22, 0, Math.PI * 2);
      ctx.fill();
    }

    function checkRevealPercent() {
      if (cleared) return;
      const img = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      let transparent = 0;
      const step = 16;
      let sampled = 0;
      for (let i = 3; i < img.length; i += 4 * step) {
        sampled++;
        if (img[i] < 40) transparent++;
      }
      if (sampled > 0 && transparent / sampled > 0.42) {
        cleared = true;
        card.classList.add("is-scratched");
        scratchedVoucherCount++;
        updatePage4Puzzle();
        soundEngine.playChime();
        const r = card.getBoundingClientRect();
        launchBurst(r.left + r.width / 2, r.top + r.height / 2, 38);
      }
    }

    paintFoil();
    window.addEventListener("resize", () => {
      if (!cleared && currentPage === 4) paintFoil();
    });

    canvas.addEventListener("pointerdown", (e) => {
      scratching = true;
      canvas.setPointerCapture(e.pointerId);
      scratchAt(e.clientX, e.clientY);
    });
    canvas.addEventListener("pointermove", (e) => {
      if (!scratching) return;
      scratchAt(e.clientX, e.clientY);
    });
    canvas.addEventListener("pointerup", () => {
      if (!scratching) return;
      scratching = false;
      checkRevealPercent();
    });
  }

  // ---------------------------------------------------------------------------
  // Personalizer Drawer & Sharing
  // ---------------------------------------------------------------------------
  function openDrawer() {
    syncFormFromState();
    drawerShareFallback.hidden = true;
    customizerBackdrop.hidden = false;
    inputRecipient.focus();
  }

  function closeDrawer() {
    customizerBackdrop.hidden = true;
  }

  openCustomizerBtn.addEventListener("click", openDrawer);
  closeCustomizerBtn.addEventListener("click", closeDrawer);
  customizerBackdrop.addEventListener("click", (e) => {
    if (e.target === customizerBackdrop) closeDrawer();
  });

  customizerForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const nextDob = normalizeDobString(inputDob ? inputDob.value : DEFAULTS.dob);
    const dobChanged = nextDob !== state.dob;
    state = {
      recipient: inputRecipient.value.trim() || DEFAULTS.recipient,
      age: inputAge.value.trim() || DEFAULTS.age,
      dob: nextDob,
      sender: inputSender.value.trim() || DEFAULTS.sender,
      subtitle: inputSubtitle.value.trim() || DEFAULTS.subtitle,
      letter: inputLetter.value.trim() || DEFAULTS.letter
    };

    syncUrlHash();
    applyStateToDOM();
    if (dobChanged) resetDateLock(true);
    renderPolaroidDeck();
    closeDrawer();
    showToast("Personalization applied!");
  });

  inputPhoto.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      customPhotoDataUrl = String(reader.result);
      deckIndex = 0;
      renderPolaroidDeck();
      showToast("Custom photo added to the Memory Deck!");
    };
    reader.readAsDataURL(file);
  });

  resetDefaultsBtn.addEventListener("click", () => {
    state = { ...DEFAULTS };
    customPhotoDataUrl = null;
    inputPhoto.value = "";
    try {
      window.history.replaceState(null, "", window.location.pathname);
    } catch {
      window.location.hash = "";
    }
    syncFormFromState();
    applyStateToDOM();
    resetDateLock(true);
    renderPolaroidDeck();
    drawerShareFallback.hidden = true;
    shareFallback.hidden = true;
    showToast("Reset to default keepsake.");
  });

  copyLinkDrawerBtn.addEventListener("click", () => {
    const nextDob = normalizeDobString(inputDob ? inputDob.value : DEFAULTS.dob);
    const dobChanged = nextDob !== state.dob;
    state = {
      recipient: inputRecipient.value.trim() || DEFAULTS.recipient,
      age: inputAge.value.trim() || DEFAULTS.age,
      dob: nextDob,
      sender: inputSender.value.trim() || DEFAULTS.sender,
      subtitle: inputSubtitle.value.trim() || DEFAULTS.subtitle,
      letter: inputLetter.value.trim() || DEFAULTS.letter
    };
    applyStateToDOM();
    if (dobChanged) resetDateLock(true);
    renderPolaroidDeck();
    copyShareUrl("drawer");
  });

  shareBtn.addEventListener("click", () => copyShareUrl("letter"));

  manualCopyBtn.addEventListener("click", async () => {
    const ok = await writeTextToClipboard(shareUrlOutput.value);
    showToast(ok ? "Copied to clipboard!" : "Select the text and press Ctrl+C");
  });

  drawerManualCopyBtn.addEventListener("click", async () => {
    const ok = await writeTextToClipboard(drawerUrlOutput.value);
    showToast(ok ? "Copied to clipboard!" : "Select the text and press Ctrl+C");
  });

  // Topbar & Action Controls
  if (musicToggle) {
    musicToggle.addEventListener("click", () => soundEngine.playMelody());
  }

  window.addEventListener("pointermove", (e) => {
    pointer.x = e.clientX / Math.max(1, window.innerWidth);
    pointer.y = e.clientY / Math.max(1, window.innerHeight);
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !customizerBackdrop.hidden) {
      closeDrawer();
    }
  });

  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // ---------------------------------------------------------------------------
  // Bootstrap
  // ---------------------------------------------------------------------------
  const now = new Date();
  const introDateEl = document.getElementById("intro-date");
  if (introDateEl) {
    introDateEl.textContent = now.toLocaleDateString(undefined, {
      month: "short",
      day: "numeric",
      year: "numeric"
    });
  }
  if (dateMonthLabel) {
    dateMonthLabel.textContent = now
      .toLocaleDateString(undefined, { month: "long", year: "numeric" })
      .toUpperCase();
  }

  injectFlourishes();
  applyStateToDOM();
  updatePage1Puzzle();
  resetDateLock(true);
  renderPolaroidDeck();
  showPage(0);
  initSky();
  resizeFx();
  renderSky();
  renderFx();

  window.addEventListener("resize", () => {
    initSky();
    resizeFx();
  });
})();
