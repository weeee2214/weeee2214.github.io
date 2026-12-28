(function () {
  "use strict";

  const SVG_NS = "http://www.w3.org/2000/svg";

  /* ── 內建向量圖示（皆含明確 SVG 命名空間）───────────────── */
  const ICONS = {
    sun:
      '<svg xmlns="http://www.w3.org/2000/svg" class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.2M12 19.3v2.2M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6"/></svg>',
    twilight:
      '<svg xmlns="http://www.w3.org/2000/svg" class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 17h16"/><path d="M7 17a5 5 0 0 1 10 0"/><path d="M12 6v3M6.2 10.2l1.6 1.6M17.8 10.2l-1.6 1.6"/></svg>',
    moon:
      '<svg xmlns="http://www.w3.org/2000/svg" class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>',
    refresh:
      '<svg xmlns="http://www.w3.org/2000/svg" class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12a8 8 0 1 1-2.34-5.66L20 8.5"/><path d="M20 3.5v5h-5"/></svg>',
    sparkle:
      '<svg xmlns="http://www.w3.org/2000/svg" class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l2.2 6.2L20.5 11.5l-6.3 2.3L12 20l-2.2-6.2L3.5 11.5l6.3-2.3z"/></svg>',
    heart:
      '<svg xmlns="http://www.w3.org/2000/svg" class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 5.6a5.2 5.2 0 0 0-7.4 0L12 7l-1.4-1.4a5.2 5.2 0 0 0-7.4 7.4L4.6 14.4 12 21l7.4-6.6 1.4-1.4a5.2 5.2 0 0 0 0-7.4z"/></svg>',
    x:
      '<svg xmlns="http://www.w3.org/2000/svg" class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4l16 16M20 4L4 20"/></svg>',
    instagram:
      '<svg xmlns="http://www.w3.org/2000/svg" class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.4" cy="6.6" r="1"/></svg>',
    plurk:
      '<svg xmlns="http://www.w3.org/2000/svg" class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 20V5h6a4.5 4.5 0 0 1 0 9H7"/></svg>',
    threads:
      '<svg xmlns="http://www.w3.org/2000/svg" class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16.5 11.4c0 3.2-1.8 5.2-4.6 5.2-2.2 0-3.7-1.1-3.7-2.8 0-1.6 1.4-2.8 3.6-2.8 1.9 0 3.5.7 4.7 1.8"/><path d="M19.8 12.2a7.8 7.8 0 1 1-2.5-5.8"/><path d="M16.5 11.4c0-2.6-1.6-4.2-4.2-4.2-1.5 0-2.8.5-3.6 1.4"/></svg>',
    pixiv:
      '<svg xmlns="http://www.w3.org/2000/svg" class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 20V6.5"/><path d="M7 7.5c1.8-1.9 4.2-2.8 6.8-2.3 3.1.6 5.2 3.1 5.2 6.2s-2.1 5.6-5.2 6.2c-2.6.5-5-.4-6.8-2.3"/></svg>',
    discord:
      '<svg xmlns="http://www.w3.org/2000/svg" class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8.5 5.5A12 12 0 0 1 15.5 5.5L17 4.5a17 17 0 0 1 3 11.5 12 12 0 0 1-4.5 2.5l-1-1.6"/><path d="M8.5 5.5L7 4.5A17 17 0 0 0 4 16a12 12 0 0 0 4.5 2.5l1-1.6"/><path d="M7.5 15.2a11 11 0 0 0 9 0"/><circle cx="9.2" cy="12" r="1.2" fill="currentColor" stroke="none"/><circle cx="14.8" cy="12" r="1.2" fill="currentColor" stroke="none"/></svg>',
    youtube:
      '<svg xmlns="http://www.w3.org/2000/svg" class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5.5" width="18" height="13" rx="4"/><path d="M10.2 9.4L15 12l-4.8 2.6z" fill="currentColor" stroke="none"/></svg>',
    tiktok:
      '<svg xmlns="http://www.w3.org/2000/svg" class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4v11.5a3.5 3.5 0 1 1-2.5-3.35"/><path d="M14 4c.6 2.6 2.3 4.3 5 4.8"/></svg>',
    facebook:
      '<svg xmlns="http://www.w3.org/2000/svg" class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 20v-7.5H17l.6-3.2h-3.1V7.6c0-1 .4-1.8 1.9-1.8h1.3V3h-2.1c-2.6 0-4.3 1.6-4.3 4.3v2H8.8v3.2h2.5V20"/></svg>',
    github:
      '<svg xmlns="http://www.w3.org/2000/svg" class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 19c-4 1.2-4-2-5.5-2.5m11 4.5v-3.2a2.8 2.8 0 0 0-.8-2.2c2.7-.3 5.5-1.3 5.5-5.8a4.6 4.6 0 0 0-1.2-3.2 4.3 4.3 0 0 0-.1-3.1s-1-.3-3.3 1.2a11.3 11.3 0 0 0-6 0C6.3 3.2 5.3 3.5 5.3 3.5a4.3 4.3 0 0 0-.1 3.1A4.6 4.6 0 0 0 4 9.8c0 4.5 2.8 5.5 5.5 5.8a2.8 2.8 0 0 0-.8 2.2V21"/></svg>',
    mail:
      '<svg xmlns="http://www.w3.org/2000/svg" class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m4 7 8 6 8-6"/></svg>',
    at:
      '<svg xmlns="http://www.w3.org/2000/svg" class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M16 12v1.8a2.2 2.2 0 0 0 4.4 0V12a8.4 8.4 0 1 0-3.2 6.6"/></svg>',
    globe:
      '<svg xmlns="http://www.w3.org/2000/svg" class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18z"/></svg>',
    music:
      '<svg xmlns="http://www.w3.org/2000/svg" class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18V6l11-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/></svg>',
    shop:
      '<svg xmlns="http://www.w3.org/2000/svg" class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 8h14l-1 12H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
    copy:
      '<svg xmlns="http://www.w3.org/2000/svg" class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M15 9V6.5A2.5 2.5 0 0 0 12.5 4h-6A2.5 2.5 0 0 0 4 6.5v6A2.5 2.5 0 0 0 6.5 15H9"/></svg>',
    check:
      '<svg xmlns="http://www.w3.org/2000/svg" class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
    arrow:
      '<svg xmlns="http://www.w3.org/2000/svg" class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M9 7h8v8"/></svg>',
    arrowLeft:
      '<svg xmlns="http://www.w3.org/2000/svg" class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5"/><path d="m11 6-6 6 6 6"/></svg>',
    arrowRight:
      '<svg xmlns="http://www.w3.org/2000/svg" class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>',
    close:
      '<svg xmlns="http://www.w3.org/2000/svg" class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    chevronDown:
      '<svg xmlns="http://www.w3.org/2000/svg" class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>'
  };

  const MOODS = [
    {
      id: "morning",
      label: "日和",
      icon: "sun",
      themeColor: "#FDF9F6",
      poster: "./assets/images/poster-morning.svg",
      particles: ["rgba(232,148,176,0.34)", "rgba(156,204,244,0.32)", "rgba(255,255,255,0.68)"]
    },
    {
      id: "dusk",
      label: "暮光",
      icon: "twilight",
      themeColor: "#1F1E2B",
      poster: "./assets/images/poster-dusk.svg",
      particles: ["rgba(248,194,214,0.34)", "rgba(196,178,240,0.28)", "rgba(255,232,216,0.4)"]
    },
    {
      id: "midnight",
      label: "星夜",
      icon: "moon",
      themeColor: "#131722",
      poster: "./assets/images/poster-dusk.svg",
      particles: ["rgba(166,202,248,0.32)", "rgba(210,192,248,0.28)", "rgba(255,255,255,0.45)"]
    }
  ];

  const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ── 安全 DOM 與網址工具 ─────────────────────────────────── */
  function el(tag, attrs, children) {
    const node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (key) {
        const value = attrs[key];
        if (value === null || value === undefined || value === false) return;
        if (key === "className") {
          node.className = value;
        } else if (key === "text") {
          node.textContent = String(value);
        } else if (value === true) {
          node.setAttribute(key, "");
        } else if (key.startsWith("on") && typeof value === "function") {
          node.addEventListener(key.slice(2).toLowerCase(), value);
        } else {
          node.setAttribute(key, String(value));
        }
      });
    }
    if (children) {
      const list = Array.isArray(children) ? children : [children];
      list.forEach(function (child) {
        if (child === null || child === undefined || child === false) return;
        if (typeof child === "string" || typeof child === "number") {
          node.appendChild(document.createTextNode(String(child)));
        } else {
          node.appendChild(child);
        }
      });
    }
    return node;
  }

  function sanitizeUrl(rawUrl) {
    if (typeof rawUrl !== "string") return "";
    const trimmed = rawUrl.trim();
    if (!trimmed) return "";
    if (
      trimmed.startsWith("./") ||
      trimmed.startsWith("../") ||
      trimmed.startsWith("#") ||
      trimmed.startsWith("/")
    ) {
      return trimmed;
    }
    try {
      const parsed = new URL(trimmed, window.location.href);
      if (
        parsed.protocol === "https:" ||
        parsed.protocol === "http:" ||
        parsed.protocol === "mailto:"
      ) {
        return trimmed;
      }
      return "";
    } catch (_err) {
      return "";
    }
  }

  function createIcon(name) {
    let svgMarkup = ICONS[name] || ICONS.globe;
    if (svgMarkup.indexOf("xmlns=") === -1) {
      svgMarkup = svgMarkup.replace("<svg ", '<svg xmlns="' + SVG_NS + '" ');
    }
    const parser = new DOMParser();
    const doc = parser.parseFromString(svgMarkup, "image/svg+xml");
    const svgNode = doc.documentElement;
    if (!svgNode || svgNode.localName !== "svg" || svgNode.namespaceURI !== SVG_NS) {
      return document.createTextNode("");
    }
    return document.importNode(svgNode, true);
  }

  function setEmojiFavicon(emoji) {
    if (!emoji) return;
    const link = document.getElementById("dynamic-favicon");
    if (!link) return;
    const safeEmoji = String(emoji).slice(0, 4).replace(/[<>&"']/g, "");
    const svg =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">' +
      '<text x="32" y="48" text-anchor="middle" font-size="44">' +
      safeEmoji +
      "</text></svg>";
    link.setAttribute("href", "data:image/svg+xml," + encodeURIComponent(svg));
  }

  /* ── 讀取設定與檢查 ──────────────────────────────────────── */
  const config = window.SITE_CONFIG;
  const topBarEl = document.getElementById("top-bar");
  const posterEl = document.getElementById("poster-spine");
  const navEl = document.getElementById("chapter-nav");
  const viewportEl = document.getElementById("deck-viewport");
  const pagerEl = document.getElementById("deck-pager");
  const dockEl = document.getElementById("mobile-dock");
  const footerEl = document.getElementById("site-footer");
  const toastEl = document.getElementById("toast");

  if (!config || !config.chapters) {
    viewportEl.appendChild(
      el("div", {
        className: "config-error",
        text: "找不到 config.js 設定檔，請確認 index.html 與 config.js 放在同一個資料夾中。"
      })
    );
    return;
  }

  if (config.meta) {
    if (config.meta.pageTitle) document.title = config.meta.pageTitle;
    if (config.meta.description) {
      const desc = document.querySelector('meta[name="description"]');
      if (desc) desc.setAttribute("content", config.meta.description);
    }
    if (config.meta.faviconEmoji) {
      setEmojiFavicon(config.meta.faviconEmoji);
    }
  }

  /* ── 輕量環境光點畫布（Ambient Canvas）──────────────────── */
  const ambientState = {
    palette: MOODS[0].particles,
    pointerX: 0,
    pointerY: 0
  };

  function initAmbientCanvas() {
    const canvas = document.getElementById("ambient-canvas");
    if (!canvas || !canvas.getContext) return;
    if (config.theme && config.theme.enableParticles === false) {
      canvas.style.display = "none";
      return;
    }

    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener("resize", resize);

    const motes = [];
    const count = 26;
    for (let i = 0; i < count; i += 1) {
      motes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 2 + Math.random() * 5.5,
        vx: (Math.random() - 0.5) * 0.22,
        vy: -0.1 - Math.random() * 0.22,
        colorIdx: i % 3,
        phase: Math.random() * Math.PI * 2
      });
    }

    if (!reducedMotion) {
      window.addEventListener(
        "pointermove",
        function (event) {
          ambientState.pointerX = (event.clientX / Math.max(width, 1) - 0.5) * 18;
          ambientState.pointerY = (event.clientY / Math.max(height, 1) - 0.5) * 14;
        },
        { passive: true }
      );
    }

    function drawFrame(time) {
      ctx.clearRect(0, 0, width, height);
      const t = time * 0.001;
      for (let i = 0; i < motes.length; i += 1) {
        const m = motes[i];
        if (!reducedMotion) {
          m.x += m.vx + Math.sin(t * 0.7 + m.phase) * 0.14;
          m.y += m.vy;
          if (m.y < -20) {
            m.y = height + 20;
            m.x = Math.random() * width;
          }
          if (m.x < -20) m.x = width + 20;
          if (m.x > width + 20) m.x = -20;
        }
        const px = m.x + ambientState.pointerX * (m.r / 7);
        const py = m.y + ambientState.pointerY * (m.r / 7);
        ctx.beginPath();
        ctx.fillStyle = ambientState.palette[m.colorIdx] || ambientState.palette[0];
        ctx.arc(px, py, m.r, 0, Math.PI * 2);
        ctx.fill();
      }
      if (!reducedMotion) {
        window.requestAnimationFrame(drawFrame);
      }
    }

    if (reducedMotion) {
      drawFrame(0);
    } else {
      window.requestAnimationFrame(drawFrame);
    }
  }

  /* ── Toast 與一鍵複製 ───────────────────────────────────── */
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toastEl.classList.remove("is-visible");
    }, 2200);
  }

  function fallbackCopy(text) {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    textarea.style.pointerEvents = "none";
    document.body.appendChild(textarea);
    textarea.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (_err) {
      ok = false;
    }
    document.body.removeChild(textarea);
    return ok;
  }

  function copyToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(
        function () {
          return true;
        },
        function () {
          return fallbackCopy(text);
        }
      );
    }
    return Promise.resolve(fallbackCopy(text));
  }

  function handleCopy(text, tileBtn, actionEl) {
    copyToClipboard(text).then(function (ok) {
      if (ok) {
        showToast("已複製：" + text);
        tileBtn.classList.add("is-copied");
        actionEl.textContent = "";
        actionEl.appendChild(createIcon("check"));
        window.setTimeout(function () {
          tileBtn.classList.remove("is-copied");
          actionEl.textContent = "";
          actionEl.appendChild(createIcon("copy"));
        }, 1600);
      } else {
        showToast("複製失敗，請手動複製：" + text);
      }
    });
  }

  /* ── 光影主題切換 ────────────────────────────────────────── */
  const moodButtons = [];
  let posterImgEl = null;

  function applyTheme(presetId) {
    const mood =
      MOODS.find(function (m) {
        return m.id === presetId;
      }) || MOODS[0];

    document.documentElement.setAttribute("data-theme", mood.id);

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute("content", mood.themeColor);

    ambientState.palette = mood.particles;

    if (posterImgEl) {
      const customPoster =
        config.profile && typeof config.profile.posterImage === "string"
          ? sanitizeUrl(config.profile.posterImage)
          : "";
      posterImgEl.setAttribute("src", customPoster || mood.poster);
    }

    moodButtons.forEach(function (btn) {
      btn.setAttribute(
        "aria-pressed",
        btn.getAttribute("data-mood") === mood.id ? "true" : "false"
      );
    });
  }

  /* ── 頂部期刊資訊列與即時時鐘 ────────────────────────────── */
  function formatClock() {
    const meta = config.meta || {};
    const tz = meta.timeZone || "Asia/Taipei";
    try {
      const fmt = new Intl.DateTimeFormat("zh-Hant", {
        timeZone: tz,
        hour: "2-digit",
        minute: "2-digit",
        hour12: false
      });
      return fmt.format(new Date());
    } catch (_err) {
      const d = new Date();
      return (
        String(d.getHours()).padStart(2, "0") +
        ":" +
        String(d.getMinutes()).padStart(2, "0")
      );
    }
  }

  function formatDayCounter(dayCounterCfg, timeZone) {
    if (!dayCounterCfg || !dayCounterCfg.startDate) return "";
    const parts = String(dayCounterCfg.startDate).trim().split(/[-/]/);
    if (parts.length !== 3) return "";
    const sy = Number(parts[0]);
    const sm = Number(parts[1]);
    const sd = Number(parts[2]);
    if (!sy || !sm || !sd) return "";

    let ty;
    let tm;
    let td;
    try {
      const fmt = new Intl.DateTimeFormat("en-CA", {
        timeZone: timeZone || "Asia/Taipei",
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
      });
      const dateParts = fmt.formatToParts(new Date());
      ty = Number(dateParts.find(function (p) { return p.type === "year"; }).value);
      tm = Number(dateParts.find(function (p) { return p.type === "month"; }).value);
      td = Number(dateParts.find(function (p) { return p.type === "day"; }).value);
    } catch (_err) {
      const now = new Date();
      ty = now.getFullYear();
      tm = now.getMonth() + 1;
      td = now.getDate();
    }

    const diffDays = Math.round(
      (Date.UTC(ty, tm - 1, td) - Date.UTC(sy, sm - 1, sd)) / 86400000
    );
    const label = dayCounterCfg.label || ("SINCE " + sy + "/" + String(sm).padStart(2, "0") + "/" + String(sd).padStart(2, "0"));
    if (diffDays >= 0) {
      return label + " // DAY " + (diffDays + 1);
    }
    return label + " // D-" + Math.abs(diffDays);
  }

  function renderTopBar() {
    topBarEl.textContent = "";
    const meta = config.meta || {};
    const showSwitcher = !(config.theme && config.theme.showThemeSwitcher === false);
    const tz = meta.timeZone || "Asia/Taipei";
    const getLeftLabel = function () {
      if (meta.dayCounter && meta.dayCounter.startDate) {
        return formatDayCounter(meta.dayCounter, tz);
      }
      return meta.issueLabel || "ISSUE 01 // PROFILE";
    };

    const issueTextEl = el("span", {
      className: "top-meta__issue",
      text: getLeftLabel()
    });
    const clockText = el("span", { text: (meta.timeLabel || "TW") + " " + formatClock() });

    const leftMeta = el("div", { className: "top-meta" }, [
      issueTextEl,
      showSwitcher
        ? el("span", { className: "top-meta__clock" }, [
            el("span", { className: "live-dot", "aria-hidden": "true" }),
            clockText
          ])
        : null
    ]);
    topBarEl.appendChild(leftMeta);

    if (showSwitcher) {
      const toggle = el("div", {
        className: "mood-toggle",
        role: "group",
        "aria-label": "切換頁面光影主題"
      });
      MOODS.forEach(function (mood) {
        const btn = el(
          "button",
          {
            type: "button",
            className: "mood-btn",
            "data-mood": mood.id,
            "aria-pressed": "false",
            "aria-label": "切換為" + mood.label + "主題",
            title: mood.label,
            onClick: function () {
              applyTheme(mood.id);
            }
          },
          [createIcon(mood.icon), el("span", { text: mood.label })]
        );
        moodButtons.push(btn);
        toggle.appendChild(btn);
      });
      topBarEl.appendChild(toggle);
    } else {
      topBarEl.appendChild(
        el("span", { className: "top-clock-right" }, [
          el("span", { className: "live-dot", "aria-hidden": "true" }),
          clockText
        ])
      );
    }

    window.setInterval(function () {
      issueTextEl.textContent = getLeftLabel();
      clockText.textContent = (meta.timeLabel || "TW") + " " + formatClock();
    }, 30000);
  }

  /* ── 左側藝術海報封面與細微 3D 傾角 ──────────────────────── */
  function renderPoster() {
    const p = config.profile || {};
    posterEl.textContent = "";

    posterImgEl = el("img", {
      className: "poster-img",
      src: sanitizeUrl(p.posterImage) || MOODS[0].poster,
      alt: p.posterAlt || p.name || "個人封面畫報"
    });
    if (p.posterPosition) {
      posterImgEl.style.setProperty("--poster-pos", String(p.posterPosition));
    }
    if (p.posterPositionMobile) {
      posterImgEl.style.setProperty("--poster-pos-mobile", String(p.posterPositionMobile));
    }
    posterImgEl.addEventListener("error", function () {
      posterImgEl.style.opacity = "0";
    });

    const metaRow =
      p.statusText || p.verticalLabel
        ? el("div", { className: "poster-meta-row" }, [
            p.statusText
              ? el("span", { className: "poster-status" }, [
                  el("span", { className: "live-dot", "aria-hidden": "true" }),
                  el("span", { text: p.statusText })
                ])
              : el("span"),
            p.verticalLabel
              ? el("span", { className: "poster-tag", text: p.verticalLabel })
              : null
          ])
        : null;

    const identity = el("div", { className: "poster-identity" }, [
      metaRow,
      el("h1", { className: "poster-name", text: p.name || "個人檔案" }),
      p.handle ? el("p", { className: "poster-handle", text: p.handle }) : null,
      p.tagline ? el("p", { className: "poster-tagline", text: p.tagline }) : null
    ]);

    const media = el("div", { className: "poster-media" }, [
      posterImgEl,
      el("div", { className: "poster-sheen", "aria-hidden": "true" })
    ]);

    posterEl.appendChild(media);
    posterEl.appendChild(identity);

    if (
      !reducedMotion &&
      window.matchMedia &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches
    ) {
      posterEl.addEventListener("pointermove", function (event) {
        if (window.innerWidth < 860) return;
        const rect = posterEl.getBoundingClientRect();
        const px = (event.clientX - rect.left) / rect.width;
        const py = (event.clientY - rect.top) / rect.height;
        const rx = (0.5 - py) * 6;
        const ry = (px - 0.5) * 6;
        posterEl.style.setProperty("--rx", rx.toFixed(2) + "deg");
        posterEl.style.setProperty("--ry", ry.toFixed(2) + "deg");
        posterEl.style.setProperty("--mx", Math.round(px * 100) + "%");
        posterEl.style.setProperty("--my", Math.round(py * 100) + "%");
      });
      posterEl.addEventListener("pointerleave", function () {
        posterEl.style.setProperty("--rx", "0deg");
        posterEl.style.setProperty("--ry", "0deg");
      });
    }
  }

  /* ── 五章節建構與共用的圖片燈箱 ──────────────────────────── */
  const lightboxEl = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxCloseBtn = document.getElementById("lightbox-close");
  let lightboxLastFocus = null;

  function openLightbox(item) {
    if (!lightboxEl || !item) return;
    const src = sanitizeUrl(item.src);
    if (!src) return;
    lightboxLastFocus = document.activeElement;
    lightboxImg.setAttribute("src", src);
    lightboxImg.setAttribute("alt", item.title || item.caption || "圖片預覽");
    lightboxImg.classList.toggle("is-light-mat", Boolean(item.lightBg));
    lightboxTitle.textContent = item.title || "";
    lightboxCaption.textContent = item.caption || "";
    lightboxEl.hidden = false;
    document.body.style.overflow = "hidden";
    if (lightboxCloseBtn) lightboxCloseBtn.focus();
  }

  function closeLightbox() {
    if (!lightboxEl || lightboxEl.hidden) return;
    lightboxEl.hidden = true;
    document.body.style.overflow = "";
    lightboxImg.removeAttribute("src");
    if (lightboxLastFocus && typeof lightboxLastFocus.focus === "function") {
      lightboxLastFocus.focus();
    }
  }

  if (lightboxEl && lightboxCloseBtn) {
    lightboxCloseBtn.appendChild(createIcon("close"));
    lightboxCloseBtn.addEventListener("click", closeLightbox);
    lightboxEl.querySelectorAll("[data-lightbox-close]").forEach(function (node) {
      node.addEventListener("click", closeLightbox);
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && !lightboxEl.hidden) {
        event.preventDefault();
        closeLightbox();
      }
    });
  }

  function buildGalleryStrip(items) {
    const valid = (Array.isArray(items) ? items : []).filter(function (g) {
      return g && sanitizeUrl(g.src);
    });
    if (!valid.length) return null;
    const strip = el("div", { className: "gallery-strip" });
    valid.forEach(function (g) {
      const figClasses = ["gallery-thumb"];
      if (g.fit === "contain") figClasses.push("is-contain");
      if (g.lightBg) figClasses.push("is-light-bg");
      const fig = el("figure", { className: figClasses.join(" ") });
      const btn = el("button", {
        type: "button",
        className: "gallery-thumb__btn",
        "aria-label": "放大檢視：" + (g.title || g.caption || "圖片"),
        onClick: function () {
          openLightbox(g);
        }
      });
      const img = el("img", {
        src: sanitizeUrl(g.src),
        alt: g.title || g.caption || "展示圖片",
        loading: "lazy"
      });
      if (g.position) {
        img.style.objectPosition = String(g.position);
      }
      img.addEventListener("error", function () {
        fig.classList.add("is-hidden");
      });
      btn.appendChild(img);
      fig.appendChild(btn);
      if (g.title || g.caption) {
        fig.appendChild(
          el("figcaption", { text: g.title || g.caption })
        );
      }
      strip.appendChild(fig);
    });
    return strip;
  }

  const chapterOrder = ["about", "likes", "yume", "note", "links"].filter(function (key) {
    return Boolean(config.chapters[key]);
  });
  const panelMap = {};
  const desktopTabMap = {};
  const dockTabMap = {};
  let activeIndex = 0;

  function buildChapterHead(ch) {
    return el("div", { className: "chapter-head" }, [
      el("div", null, [
        el("p", {
          className: "chapter-eyebrow",
          text: "CHAPTER " + (ch.code || "")
        }),
        el("h2", { className: "chapter-title", text: ch.title || ch.navLabel })
      ]),
      ch.subtitle
        ? el("p", { className: "chapter-subtitle", text: ch.subtitle })
        : null
    ]);
  }

  function renderAboutChapter(ch) {
    const section = el("article", {
      className: "chapter-panel",
      id: "panel-about",
      role: "tabpanel",
      "aria-label": (ch.code || "01") + " " + (ch.navLabel || ch.title || "自介")
    });
    section.appendChild(buildChapterHead(ch));

    if (ch.notice && (ch.notice.title || (Array.isArray(ch.notice.items) && ch.notice.items.length))) {
      const noticeUl = el("ul", { className: "notice-card__list" });
      (Array.isArray(ch.notice.items) ? ch.notice.items : []).forEach(function (line) {
        if (line) noticeUl.appendChild(el("li", { text: line }));
      });
      section.appendChild(
        el("div", { className: "notice-card" }, [
          el("div", { className: "notice-card__head" }, [
            ch.notice.title
              ? el("h3", { className: "notice-card__title", text: ch.notice.title })
              : null,
            ch.notice.badge
              ? el("span", { className: "notice-card__badge", text: ch.notice.badge })
              : null
          ]),
          noticeUl
        ])
      );
    }

    if (ch.lead) {
      section.appendChild(el("p", { className: "about-lead", text: ch.lead }));
    }

    if (Array.isArray(ch.paragraphs) && ch.paragraphs.length) {
      const body = el("div", { className: "about-body" });
      ch.paragraphs.forEach(function (para) {
        if (para) body.appendChild(el("p", { text: para }));
      });
      section.appendChild(body);
    }

    if (Array.isArray(ch.facts) && ch.facts.length) {
      const dl = el("dl", { className: "spec-grid" });
      ch.facts.forEach(function (fact) {
        if (!fact || (!fact.label && !fact.value)) return;
        dl.appendChild(
          el("div", { className: "spec-cell" }, [
            el("dt", null, [
              fact.code ? el("span", { className: "spec-code", text: fact.code }) : null,
              el("span", { text: fact.label || "" })
            ]),
            el("dd", { text: fact.value || "" })
          ])
        );
      });
      section.appendChild(dl);
    }

    if (Array.isArray(ch.quotes) && ch.quotes.length) {
      const cleanQuotes = ch.quotes.filter(function (q) {
        return typeof q === "string" && q.trim();
      });
      if (cleanQuotes.length) {
        let quoteIndex = 0;
        let isHovered = false;
        let swapTimer = null;
        let rotateTimer = null;
        const intervalMs =
          typeof ch.quoteIntervalMs === "number" && ch.quoteIntervalMs >= 2000
            ? ch.quoteIntervalMs
            : 4500;

        const quoteTextEl = el("p", {
          className: "quote-rotator__text",
          text: cleanQuotes[0]
        });
        const countEl = el("span", {
          className: "quote-rotator__count",
          text: "1 / " + cleanQuotes.length
        });

        function updateCount() {
          countEl.textContent = quoteIndex + 1 + " / " + cleanQuotes.length;
        }

        function goToQuote(nextIdx) {
          const targetIdx =
            ((nextIdx % cleanQuotes.length) + cleanQuotes.length) % cleanQuotes.length;
          if (targetIdx === quoteIndex) return;
          quoteIndex = targetIdx;
          updateCount();
          window.clearTimeout(swapTimer);
          quoteTextEl.classList.add("is-fading");
          swapTimer = window.setTimeout(function () {
            quoteTextEl.textContent = cleanQuotes[quoteIndex];
            quoteTextEl.classList.remove("is-fading");
          }, 260);
        }

        function restartTimer() {
          window.clearInterval(rotateTimer);
          if (reducedMotion || cleanQuotes.length <= 1) return;
          rotateTimer = window.setInterval(function () {
            if (!isHovered && !document.hidden) {
              goToQuote(quoteIndex + 1);
            }
          }, intervalMs);
        }

        const nextBtn =
          cleanQuotes.length > 1
            ? el(
                "button",
                {
                  type: "button",
                  className: "quote-next-btn",
                  "aria-label": "換一句小語",
                  onClick: function () {
                    nextBtn.classList.remove("is-spinning");
                    void nextBtn.offsetWidth;
                    nextBtn.classList.add("is-spinning");
                    goToQuote(quoteIndex + 1);
                    restartTimer();
                  }
                },
                [createIcon("refresh"), el("span", { text: "換一句" })]
              )
            : null;

        const rotator = el(
          "div",
          {
            className: "quote-rotator",
            role: "region",
            "aria-label": ch.quotesTitle || "鳥巢小語",
            "aria-live": "polite"
          },
          [
            el("div", { className: "quote-rotator__head" }, [
              el("div", { className: "quote-rotator__meta" }, [
                el("span", {
                  className: "quote-rotator__label",
                  text: ch.quotesTitle || "鳥巢小語"
                }),
                cleanQuotes.length > 1 ? countEl : null
              ]),
              nextBtn
            ]),
            el("div", { className: "quote-rotator__stage" }, quoteTextEl)
          ]
        );

        rotator.addEventListener("pointerenter", function () {
          isHovered = true;
        });
        rotator.addEventListener("pointerleave", function () {
          isHovered = false;
        });

        restartTimer();
        section.appendChild(rotator);
      }
    }

    return section;
  }

  function renderLikesChapter(ch) {
    const section = el("article", {
      className: "chapter-panel",
      id: "panel-likes",
      role: "tabpanel",
      "aria-label": (ch.code || "02") + " " + (ch.navLabel || ch.title || "坑單")
    });
    section.appendChild(buildChapterHead(ch));

    const items = (Array.isArray(ch.items) ? ch.items : []).filter(function (it) {
      return it && it.label;
    });
    const sectionsMeta = ch.sections || {};

    const buckets = { active: [], oshi: [], watched: [] };
    items.forEach(function (it) {
      const hasNote = typeof it.note === "string" && it.note.trim().length > 0;
      if (it.category === "active") {
        buckets.active.push(it);
      } else if (hasNote) {
        buckets.oshi.push(it);
      } else {
        buckets.watched.push(it);
      }
    });

    const defaultCats = [
      { id: "all", label: "全部" },
      { id: "active", label: "主要活躍" },
      { id: "oshi", label: "作品推角" },
      { id: "watched", label: "其他看過" }
    ];
    const rawCategories =
      Array.isArray(ch.categories) && ch.categories.length ? ch.categories : defaultCats;
    const countMap = {
      all: items.length,
      active: buckets.active.length,
      oshi: buckets.oshi.length,
      watched: buckets.watched.length
    };
    const categories = rawCategories.filter(function (cat) {
      if (!cat || !cat.id) return false;
      if (cat.id === "all") return true;
      return (countMap[cat.id] || 0) > 0;
    });

    let currentCat = categories.length ? categories[0].id : "all";

    function buildFandomNotes(noteText) {
      if (typeof noteText !== "string") return null;
      const lines = noteText
        .split("\n")
        .map(function (line) {
          return line.trim();
        })
        .filter(Boolean);
      if (!lines.length) return null;

      const wrap = el("div", { className: "fandom-card__notes" });
      lines.forEach(function (line) {
        const match = line.match(/^(主推|副推|主吃)[：:\s]*(.+)$/);
        if (match) {
          const kind = match[1];
          const mod =
            kind === "主推" ? "main" : kind === "副推" ? "sub" : "ship";
          wrap.appendChild(
            el("div", { className: "fandom-note__row" }, [
              el("span", {
                className: "oshi-chip oshi-chip--" + mod,
                text: kind
              }),
              el("span", { className: "fandom-note__val", text: match[2].trim() })
            ])
          );
        } else {
          wrap.appendChild(el("p", { className: "fandom-note__memo", text: line }));
        }
      });
      return wrap;
    }

    function buildFandomCard(item, isActive) {
      const classes = ["fandom-card"];
      if (isActive) classes.push("fandom-card--active");
      if (item.featured) classes.push("is-featured");
      const head = el("div", { className: "fandom-card__head" }, [
        el("h4", { className: "fandom-card__title", text: item.label }),
        item.tag ? el("span", { className: "fandom-card__tag", text: item.tag }) : null
      ]);
      const notes = buildFandomNotes(item.note);
      return el("div", { className: classes.join(" ") }, [head, notes]);
    }

    function buildGroupHead(meta, fallbackTitle, fallbackEn, count) {
      return el("div", { className: "fandom-group__head" }, [
        el("div", { className: "fandom-group__title-wrap" }, [
          el("h3", {
            className: "fandom-group__title",
            text: (meta && meta.title) || fallbackTitle
          }),
          el("span", {
            className: "fandom-group__en",
            text: (meta && meta.en) || fallbackEn
          })
        ]),
        el("span", {
          className: "fandom-group__count",
          text: String(count).padStart(2, "0")
        })
      ]);
    }

    const filterRow = el("div", {
      className: "filter-row",
      role: "group",
      "aria-label": "分類篩選"
    });
    const groupsWrap = el("div", { className: "fandom-groups" });

    function renderGroups() {
      groupsWrap.textContent = "";

      if (
        (currentCat === "all" || currentCat === "active") &&
        buckets.active.length
      ) {
        const grid = el("div", { className: "fandom-grid fandom-grid--active" });
        buckets.active.forEach(function (it) {
          grid.appendChild(buildFandomCard(it, true));
        });
        groupsWrap.appendChild(
          el("section", { className: "fandom-group" }, [
            buildGroupHead(
              sectionsMeta.active,
              "主要活躍",
              "ACTIVE",
              buckets.active.length
            ),
            grid
          ])
        );
      }

      if (
        (currentCat === "all" || currentCat === "oshi") &&
        buckets.oshi.length
      ) {
        const grid = el("div", { className: "fandom-grid fandom-grid--oshi" });
        buckets.oshi.forEach(function (it) {
          grid.appendChild(buildFandomCard(it, false));
        });
        groupsWrap.appendChild(
          el("section", { className: "fandom-group" }, [
            buildGroupHead(
              sectionsMeta.oshi,
              "作品與推角",
              "OSHI & NOTES",
              buckets.oshi.length
            ),
            grid
          ])
        );
      }

      if (
        (currentCat === "all" || currentCat === "watched") &&
        buckets.watched.length
      ) {
        const shelf = el("div", { className: "watched-shelf" });
        buckets.watched.forEach(function (it) {
          shelf.appendChild(el("span", { className: "watched-chip", text: it.label }));
        });
        groupsWrap.appendChild(
          el("section", { className: "fandom-group" }, [
            buildGroupHead(
              sectionsMeta.watched,
              "其他看過作品",
              "WATCHED",
              buckets.watched.length
            ),
            shelf
          ])
        );
      }
    }

    categories.forEach(function (cat) {
      const btn = el(
        "button",
        {
          type: "button",
          className: "filter-pill",
          "aria-pressed": cat.id === currentCat ? "true" : "false",
          onClick: function () {
            currentCat = cat.id;
            filterRow.querySelectorAll(".filter-pill").forEach(function (node) {
              node.setAttribute("aria-pressed", node === btn ? "true" : "false");
            });
            renderGroups();
          }
        },
        [
          el("span", { text: cat.label || cat.id }),
          typeof countMap[cat.id] === "number"
            ? el("span", {
                className: "filter-pill__count",
                text: String(countMap[cat.id])
              })
            : null
        ]
      );
      filterRow.appendChild(btn);
    });

    if (categories.length) section.appendChild(filterRow);
    section.appendChild(groupsWrap);
    if (ch.footerNote) {
      section.appendChild(el("p", { className: "chapter-footnote", text: ch.footerNote }));
    }
    renderGroups();
    return section;
  }

  function renderNoteChapter(ch) {
    const section = el("article", {
      className: "chapter-panel",
      id: "panel-note",
      role: "tabpanel",
      "aria-label": (ch.code || "03") + " " + (ch.navLabel || ch.title || "須知")
    });
    section.appendChild(buildChapterHead(ch));

    function makeGuideBox(title, list, modifier) {
      const ol = el("ol", { className: "numbered-list" });
      (Array.isArray(list) ? list : []).forEach(function (line, idx) {
        if (!line) return;
        ol.appendChild(
          el("li", null, [
            el("span", {
              className: "num-idx",
              text: String(idx + 1).padStart(2, "0")
            }),
            el("span", { text: line })
          ])
        );
      });
      return el("div", { className: "guide-box " + modifier }, [
        el("h3", { className: "guide-box__title", text: title }),
        ol
      ]);
    }

    section.appendChild(
      el("div", { className: "guide-grid" }, [
        makeGuideBox(ch.boundaryTitle || "BOUNDARY", ch.boundary, "guide-box--boundary"),
        makeGuideBox(ch.welcomeTitle || "NOTE", ch.welcome, "guide-box--neutral")
      ])
    );

    if (ch.stability && Array.isArray(ch.stability.groups)) {
      const visibleGroups = ch.stability.groups.filter(function (g) {
        return g && Array.isArray(g.items) && g.items.length > 0;
      });
      if (visibleGroups.length) {
        const stabGrid = el("div", { className: "stability-grid" });
        visibleGroups.forEach(function (g) {
          const ul = el("ul", { className: "stability-list" });
          g.items.forEach(function (line) {
            if (line) ul.appendChild(el("li", { text: line }));
          });
          stabGrid.appendChild(
            el("div", { className: "stability-card" }, [
              el("h4", { className: "stability-card__title", text: g.title || "" }),
              ul
            ])
          );
        });
        section.appendChild(
          el("div", { className: "stability-section" }, [
            el("div", { className: "stability-head" }, [
              el("h3", {
                className: "stability-head__title",
                text: ch.stability.title || "安定 / 偏愛"
              }),
              ch.stability.note
                ? el("span", { className: "stability-note", text: ch.stability.note })
                : null
            ]),
            stabGrid
          ])
        );
      }
    }

    if (ch.footerNote) {
      section.appendChild(el("p", { className: "chapter-footnote", text: ch.footerNote }));
    }
    return section;
  }

  function renderLinksChapter(ch) {
    const section = el("article", {
      className: "chapter-panel",
      id: "panel-links",
      role: "tabpanel",
      "aria-label": (ch.code || "04") + " " + (ch.navLabel || ch.title || "連結")
    });
    section.appendChild(buildChapterHead(ch));

    (Array.isArray(ch.groups) ? ch.groups : []).forEach(function (group) {
      if (!group || !Array.isArray(group.items) || !group.items.length) return;
      const grid = el("div", { className: "links-grid" });
      group.items.forEach(function (item) {
        if (!item || !item.label) return;
        const iconBox = el("span", { className: "link-tile__icon" }, createIcon(item.icon || "globe"));
        const body = el("span", { className: "link-tile__body" }, [
          el("span", { className: "link-tile__label", text: item.label }),
          item.sublabel ? el("span", { className: "link-tile__sub", text: item.sublabel }) : null
        ]);

        if (item.copyText) {
          const action = el("span", { className: "link-tile__action" }, createIcon("copy"));
          const btn = el(
            "button",
            {
              type: "button",
              className: "link-tile",
              "aria-label": "複製 " + item.label + "：" + item.copyText,
              onClick: function () {
                handleCopy(String(item.copyText), btn, action);
              }
            },
            [iconBox, body, action]
          );
          grid.appendChild(btn);
        } else {
          const href = sanitizeUrl(item.url);
          if (!href) return;
          const isExternal = /^https?:\/\//i.test(href);
          const action = el("span", { className: "link-tile__action" }, createIcon("arrow"));
          grid.appendChild(
            el(
              "a",
              {
                className: "link-tile",
                href: href,
                target: isExternal ? "_blank" : null,
                rel: isExternal ? "noopener noreferrer" : null
              },
              [iconBox, body, action]
            )
          );
        }
      });

      if (!grid.children.length) return;
      if (grid.children.length === 1) {
        grid.classList.add("links-grid--single");
      }
      section.appendChild(
        el("div", { className: "links-section" }, [
          group.title
            ? el("h3", { className: "links-section__title", text: group.title })
            : null,
          grid
        ])
      );
    });

    if (ch.closingCard && Array.isArray(ch.closingCard.lines) && ch.closingCard.lines.length) {
      const body = el("div", { className: "closing-card__body" });
      ch.closingCard.lines.forEach(function (line) {
        if (line) body.appendChild(el("p", { text: line }));
      });
      const titleEl = ch.closingCard.title
        ? el("h3", { className: "closing-card__title", text: ch.closingCard.title })
        : null;
      const closingImgSrc = sanitizeUrl(ch.closingCard.image);

      if (closingImgSrc) {
        const card = el("div", { className: "closing-card has-media" });
        const main = el("div", { className: "closing-card__main" }, [titleEl, body]);
        const mediaBtn = el("button", {
          type: "button",
          className: "closing-card__media",
          "aria-label":
            "放大檢視：" +
            (ch.closingCard.imageTitle ||
              ch.closingCard.imageAlt ||
              ch.closingCard.title ||
              "入巢邀請圖片"),
          onClick: function () {
            openLightbox({
              src: closingImgSrc,
              title: ch.closingCard.imageTitle || ch.closingCard.title || "",
              caption: ch.closingCard.imageCaption || "",
              lightBg: Boolean(ch.closingCard.imageLightBg)
            });
          }
        });
        const img = el("img", {
          className: "closing-card__img",
          src: closingImgSrc,
          alt:
            ch.closingCard.imageAlt ||
            ch.closingCard.imageTitle ||
            ch.closingCard.title ||
            "配圖",
          loading: "lazy"
        });
        if (ch.closingCard.imagePosition) {
          img.style.objectPosition = String(ch.closingCard.imagePosition);
        }
        img.addEventListener("error", function () {
          mediaBtn.remove();
          card.classList.remove("has-media");
        });
        mediaBtn.appendChild(img);
        card.appendChild(main);
        card.appendChild(mediaBtn);
        section.appendChild(card);
      } else {
        section.appendChild(el("div", { className: "closing-card" }, [titleEl, body]));
      }
    }

    if (Array.isArray(ch.gallery)) {
      const strip = buildGalleryStrip(ch.gallery);
      if (strip) {
        section.appendChild(
          el("div", { className: "links-section" }, [
            ch.galleryTitle
              ? el("h3", { className: "links-section__title", text: ch.galleryTitle })
              : null,
            strip
          ])
        );
      }
    }

    if (Array.isArray(ch.credits) && ch.credits.length) {
      const ul = el("ul", { className: "credits-list" });
      ch.credits.forEach(function (credit) {
        if (credit) ul.appendChild(el("li", { className: "credit-pill", text: credit }));
      });
      section.appendChild(
        el("div", { className: "credits-card" }, [
          el("h3", {
            className: "credits-card__title",
            text: ch.creditsTitle || "圖片感謝"
          }),
          ul
        ])
      );
    }

    return section;
  }

  /* ── 切換章節、翻頁器與手勢滑動 ──────────────────────────── */
  let pagerCounterEl = null;

  function setChapter(id, options) {
    const opts = options || {};
    const targetIdx = chapterOrder.indexOf(id);
    if (targetIdx === -1) return;

    const direction =
      opts.direction || (targetIdx >= activeIndex ? "next" : "prev");
    activeIndex = targetIdx;

    chapterOrder.forEach(function (key, idx) {
      const selected = idx === targetIdx;
      const panel = panelMap[key];
      const desktopBtn = desktopTabMap[key];
      const dockBtn = dockTabMap[key];

      if (desktopBtn) {
        desktopBtn.setAttribute("aria-selected", selected ? "true" : "false");
        desktopBtn.setAttribute("tabindex", selected ? "0" : "-1");
      }
      if (dockBtn) {
        dockBtn.setAttribute("aria-selected", selected ? "true" : "false");
      }
      if (panel) {
        panel.hidden = !selected;
        panel.classList.remove("enter-next", "enter-prev");
        if (selected && opts.animate !== false) {
          void panel.offsetWidth;
          panel.classList.add(direction === "prev" ? "enter-prev" : "enter-next");
        }
      }
    });

    if (pagerCounterEl) {
      pagerCounterEl.textContent =
        String(targetIdx + 1).padStart(2, "0") +
        " / " +
        String(chapterOrder.length).padStart(2, "0");
    }

    if (opts.updateHash !== false && window.location.hash !== "#" + id) {
      if (window.history && typeof window.history.replaceState === "function") {
        window.history.replaceState(null, "", "#" + id);
      } else {
        window.location.hash = id;
      }
    }
  }

  function stepChapter(delta) {
    if (!chapterOrder.length) return;
    const nextIdx = (activeIndex + delta + chapterOrder.length) % chapterOrder.length;
    setChapter(chapterOrder[nextIdx], {
      direction: delta < 0 ? "prev" : "next",
      updateHash: true,
      animate: true
    });
  }

  function renderYumeChapter(ch) {
    const section = el("article", {
      className: "chapter-panel",
      id: "panel-yume",
      role: "tabpanel",
      "aria-label": (ch.code || "03") + " " + (ch.navLabel || ch.title || "夢向")
    });
    section.appendChild(buildChapterHead(ch));

    if (ch.pairCard && (ch.pairCard.title || ch.pairCard.subtitle || ch.pairCard.motto)) {
      const tags = Array.isArray(ch.pairCard.tags) && ch.pairCard.tags.length
        ? el(
            "ul",
            { className: "yume-pair-tags" },
            ch.pairCard.tags.map(function (t) {
              return t ? el("li", { text: t }) : null;
            })
          )
        : null;
      section.appendChild(
        el("div", { className: "yume-pair-card" }, [
          ch.pairCard.title
            ? el("h3", { className: "yume-pair-title", text: ch.pairCard.title })
            : null,
          ch.pairCard.subtitle
            ? el("p", { className: "yume-pair-sub", text: ch.pairCard.subtitle })
            : null,
          tags,
          ch.pairCard.motto
            ? el("p", { className: "yume-pair-motto", text: ch.pairCard.motto })
            : null
        ])
      );
    }

    if (Array.isArray(ch.profiles) && ch.profiles.length) {
      const grid = el("div", { className: "yume-profiles" });
      ch.profiles.forEach(function (prof) {
        if (!prof || !prof.name) return;
        const details = Array.isArray(prof.details) && prof.details.length
          ? el(
              "ul",
              { className: "yume-profile__details" },
              prof.details.map(function (line) {
                return line ? el("li", { text: line }) : null;
              })
            )
          : null;
        grid.appendChild(
          el("div", { className: "yume-profile-card" }, [
            prof.role ? el("span", { className: "yume-profile__role", text: prof.role }) : null,
            el("h4", { className: "yume-profile__name", text: prof.name }),
            prof.summary ? el("p", { className: "yume-profile__summary", text: prof.summary }) : null,
            details
          ])
        );
      });
      section.appendChild(grid);
    }

    if (ch.highlights && Array.isArray(ch.highlights.items) && ch.highlights.items.length) {
      const list = el("ul", { className: "yume-highlights__list" });
      ch.highlights.items.forEach(function (line) {
        if (line) list.appendChild(el("li", { text: line }));
      });
      section.appendChild(
        el("div", { className: "yume-highlights" }, [
          el("h3", {
            className: "links-section__title",
            text: ch.highlights.title || "關係設定與小細節"
          }),
          list
        ])
      );
    }

    if (ch.stories && Array.isArray(ch.stories.items) && ch.stories.items.length) {
      const storyList = el("div", { className: "story-list" });
      ch.stories.items.forEach(function (st, idx) {
        if (!st || !st.title) return;
        const href = sanitizeUrl(st.url);
        if (href && /^https?:\/\//i.test(href)) {
          storyList.appendChild(
            el(
              "a",
              {
                className: "story-card story-card--link",
                href: href,
                target: "_blank",
                rel: "noopener noreferrer"
              },
              [
                el("span", { className: "story-card__head" }, [
                  el("span", { className: "story-card__meta" }, [
                    st.tag ? el("span", { className: "story-card__tag", text: st.tag }) : null,
                    el("span", { className: "story-card__title", text: st.title })
                  ]),
                  el("span", { className: "story-card__icon" }, createIcon("arrow"))
                ]),
                st.summary
                  ? el("span", { className: "story-card__summary", text: st.summary })
                  : null
              ]
            )
          );
          return;
        }

        const bodyId = "yume-story-body-" + idx;
        const contentEl = el("div", {
          className: "story-card__content",
          id: bodyId,
          hidden: true
        }, [
          el("p", { text: st.content || "" })
        ]);
        const toggleBtn = el(
          "button",
          {
            type: "button",
            className: "story-card__trigger",
            "aria-expanded": "false",
            "aria-controls": bodyId,
            onClick: function () {
              const expanded = toggleBtn.getAttribute("aria-expanded") === "true";
              toggleBtn.setAttribute("aria-expanded", expanded ? "false" : "true");
              contentEl.hidden = expanded;
              card.classList.toggle("is-open", !expanded);
            }
          },
          [
            el("span", { className: "story-card__head" }, [
              el("span", { className: "story-card__meta" }, [
                st.tag ? el("span", { className: "story-card__tag", text: st.tag }) : null,
                el("span", { className: "story-card__title", text: st.title })
              ]),
              el("span", { className: "story-card__icon" }, createIcon("chevronDown"))
            ]),
            st.summary
              ? el("span", { className: "story-card__summary", text: st.summary })
              : null
          ]
        );
        const card = el("div", { className: "story-card" }, [toggleBtn, contentEl]);
        storyList.appendChild(card);
      });

      section.appendChild(
        el("div", { className: "links-section" }, [
          el("h3", {
            className: "links-section__title",
            text: ch.stories.title || "夢向文與碎片收錄"
          }),
          storyList
        ])
      );
    }

    if (Array.isArray(ch.gallery)) {
      const strip = buildGalleryStrip(ch.gallery);
      if (strip) {
        section.appendChild(
          el("div", { className: "links-section" }, [
            ch.galleryTitle
              ? el("h3", { className: "links-section__title", text: ch.galleryTitle })
              : null,
            strip
          ])
        );
      }
    }

    if (ch.footerNote) {
      section.appendChild(el("p", { className: "chapter-footnote", text: ch.footerNote }));
    }

    return section;
  }

  function renderDeckAndNav() {
    navEl.textContent = "";
    viewportEl.textContent = "";
    dockEl.textContent = "";
    pagerEl.textContent = "";

    navEl.style.setProperty("--chapter-count", String(chapterOrder.length));
    dockEl.style.setProperty("--chapter-count", String(chapterOrder.length));

    const renderers = {
      about: renderAboutChapter,
      likes: renderLikesChapter,
      yume: renderYumeChapter,
      note: renderNoteChapter,
      links: renderLinksChapter
    };

    chapterOrder.forEach(function (id, idx) {
      const ch = config.chapters[id];
      const panel = renderers[id](ch);
      panelMap[id] = panel;
      viewportEl.appendChild(panel);

      const dBtn = el(
        "button",
        {
          type: "button",
          className: "chapter-tab",
          id: "tab-" + id,
          role: "tab",
          "aria-controls": "panel-" + id,
          "aria-selected": "false",
          tabindex: "-1",
          onClick: function () {
            setChapter(id, { updateHash: true, animate: true });
          }
        },
        [
          el("span", { className: "chapter-tab__code", text: ch.code || String(idx + 1).padStart(2, "0") }),
          el("span", { text: ch.navLabel || id })
        ]
      );
      dBtn.addEventListener("keydown", function (event) {
        if (event.key === "ArrowRight") {
          event.preventDefault();
          stepChapter(1);
          desktopTabMap[chapterOrder[activeIndex]].focus();
        } else if (event.key === "ArrowLeft") {
          event.preventDefault();
          stepChapter(-1);
          desktopTabMap[chapterOrder[activeIndex]].focus();
        }
      });
      desktopTabMap[id] = dBtn;
      navEl.appendChild(dBtn);

      const mBtn = el(
        "button",
        {
          type: "button",
          className: "dock-btn",
          "aria-controls": "panel-" + id,
          "aria-selected": "false",
          onClick: function () {
            setChapter(id, { updateHash: true, animate: true });
            if (window.innerWidth < 860) {
              const card = document.getElementById("deck-card");
              if (card && card.getBoundingClientRect().top < -20) {
                card.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
              }
            }
          }
        },
        [
          el("span", { className: "dock-btn__code", text: ch.code || String(idx + 1).padStart(2, "0") }),
          el("span", { className: "dock-btn__label", text: ch.navLabel || id })
        ]
      );
      dockTabMap[id] = mBtn;
      dockEl.appendChild(mBtn);
    });

    pagerCounterEl = el("span", { className: "pager-indicator", text: "01 / 04" });
    pagerEl.appendChild(
      el(
        "button",
        {
          type: "button",
          className: "pager-btn",
          onClick: function () {
            stepChapter(-1);
          }
        },
        [createIcon("arrowLeft"), el("span", { text: "上一頁" })]
      )
    );
    pagerEl.appendChild(pagerCounterEl);
    pagerEl.appendChild(
      el(
        "button",
        {
          type: "button",
          className: "pager-btn",
          onClick: function () {
            stepChapter(1);
          }
        },
        [el("span", { text: "下一頁" }), createIcon("arrowRight")]
      )
    );

    // 觸控左右滑動翻頁（僅水平滑動明顯大於垂直捲動時觸發）
    let touchStartX = 0;
    let touchStartY = 0;
    let tracking = false;
    viewportEl.addEventListener(
      "touchstart",
      function (event) {
        if (event.touches.length !== 1) return;
        touchStartX = event.touches[0].clientX;
        touchStartY = event.touches[0].clientY;
        tracking = true;
      },
      { passive: true }
    );
    viewportEl.addEventListener(
      "touchend",
      function (event) {
        if (!tracking || event.changedTouches.length !== 1) return;
        tracking = false;
        const dx = event.changedTouches[0].clientX - touchStartX;
        const dy = event.changedTouches[0].clientY - touchStartY;
        if (Math.abs(dx) > 52 && Math.abs(dx) > Math.abs(dy) * 1.4) {
          stepChapter(dx < 0 ? 1 : -1);
        }
      },
      { passive: true }
    );
  }

  function renderFooter() {
    footerEl.textContent = "";
    const text = (config.footer && config.footer.text) || "© 2026 EDITORIAL BIO";
    footerEl.appendChild(el("span", { text: text }));
    footerEl.appendChild(
      el("span", { className: "site-footer__hint", text: "USE ← / → TO FLIP CHAPTERS" })
    );
  }

  // 全域鍵盤左右鍵翻頁（避開輸入元件）
  document.addEventListener("keydown", function (event) {
    const tag = (event.target && event.target.tagName) || "";
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
    if (event.target && event.target.closest("#chapter-nav")) return;
    if (event.key === "ArrowRight") {
      stepChapter(1);
    } else if (event.key === "ArrowLeft") {
      stepChapter(-1);
    }
  });

  /* ── 初始化 ──────────────────────────────────────────────── */
  renderTopBar();
  renderPoster();
  renderDeckAndNav();
  renderFooter();
  initAmbientCanvas();

  applyTheme(config.theme && config.theme.preset ? config.theme.preset : "morning");

  const initialHash = window.location.hash.replace(/^#/, "");
  const initialId = chapterOrder.indexOf(initialHash) !== -1 ? initialHash : chapterOrder[0];
  setChapter(initialId, { updateHash: false, animate: false });

  window.addEventListener("hashchange", function () {
    const id = window.location.hash.replace(/^#/, "");
    if (chapterOrder.indexOf(id) !== -1) {
      setChapter(id, { updateHash: false, animate: true });
    }
  });
})();
