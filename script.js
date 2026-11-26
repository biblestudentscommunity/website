/* BIBLE STUDENTS COMMUNITY — MULTILINGUAL SITE SETTINGS
   Tamil pages use the Tamil guide; every other language uses the common English guide.
   The player starts when it enters view, begins at 60% volume, and keeps YouTube controls.
   Add a secure PayPal URL to PAYPAL_URL when it is ready. */
const YOUTUBE_VIDEO_IDS = Object.freeze({
  default: "pETYE1Tv77M",
  ta: "s4yckg6ec38"
});
const PAYPAL_URL = "";
const LANGUAGE_STORAGE_KEY = "bibleStudentsCommunityLanguage";

(() => {
  "use strict";
  const body = document.body;
  const currentLang = body.dataset.lang || document.documentElement.lang || "en";
  const languagePages = {
    ar: "ar/index.html", bg: "bg/index.html", hr: "hr/index.html", en: "index.html",
    fr: "fr/index.html", de: "de/index.html", hi: "hi/index.html", hu: "hu/index.html",
    it: "it/index.html", kn: "kn/index.html", ko: "ko/index.html", lt: "lt/index.html",
    ml: "ml/index.html", pl: "pl/index.html", pt: "pt/index.html", ro: "ro/index.html",
    ru: "ru/index.html", es: "es/index.html", ta: "ta/index.html", te: "te/index.html",
    uk: "uk/index.html"
  };
  const pagePath = (code) => {
    const target = languagePages[code] || languagePages.en;
    return currentLang === "en" ? target : `../${target}`;
  };
  const storeLanguage = (code) => {
    try { localStorage.setItem(LANGUAGE_STORAGE_KEY, code); } catch (_error) { /* Storage may be unavailable. */ }
  };
  const navigateLanguage = (code) => {
    const safe = Object.prototype.hasOwnProperty.call(languagePages, code) ? code : "en";
    storeLanguage(safe);
    window.location.assign(pagePath(safe));
  };

  const menuToggle = document.getElementById("menu-toggle");
  const primaryNav = document.getElementById("primary-nav");
  const headerLanguage = document.getElementById("header-language");
  const languageDialog = document.getElementById("language-dialog");
  const dialogLanguage = document.getElementById("dialog-language");
  const year = document.getElementById("current-year");
  const toast = document.getElementById("toast");
  let toastTimer = null;
  const showToast = (message) => {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 3200);
  };
  if (year) year.textContent = String(new Date().getFullYear());

  // Language selection: first visit opens the dialog; closing keeps the current page language.
  let savedLanguage = "";
  try { savedLanguage = localStorage.getItem(LANGUAGE_STORAGE_KEY) || ""; } catch (_error) { /* Storage may be unavailable. */ }
  if (currentLang === "en" && savedLanguage && savedLanguage !== "en" && languagePages[savedLanguage]) {
    window.location.replace(languagePages[savedLanguage]);
    return;
  }
  if (currentLang !== "en") storeLanguage(currentLang);
  if (headerLanguage) {
    headerLanguage.value = pagePath(currentLang);
    headerLanguage.addEventListener("change", () => {
      const selected = headerLanguage.selectedOptions[0]?.dataset.lang || "en";
      navigateLanguage(selected);
    });
  }
  if (!savedLanguage && languageDialog && typeof languageDialog.showModal === "function") {
    if (dialogLanguage) dialogLanguage.value = pagePath("en");
    languageDialog.showModal();
  } else {
    storeLanguage(currentLang);
  }
  document.getElementById("language-continue")?.addEventListener("click", () => {
    const selected = dialogLanguage?.selectedOptions[0]?.dataset.lang || "en";
    navigateLanguage(selected);
  });
  document.getElementById("language-english")?.addEventListener("click", () => navigateLanguage("en"));
  document.getElementById("language-close")?.addEventListener("click", () => {
    storeLanguage(currentLang);
    languageDialog?.close();
  });
  languageDialog?.addEventListener("cancel", (event) => {
    event.preventDefault();
    storeLanguage(currentLang);
    languageDialog.close();
  });

  // Mobile navigation.
  if (menuToggle && primaryNav) {
    const closeMenu = () => {
      primaryNav.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
    };
    menuToggle.addEventListener("click", () => {
      const open = menuToggle.getAttribute("aria-expanded") === "true";
      primaryNav.classList.toggle("is-open", !open);
      menuToggle.setAttribute("aria-expanded", String(!open));
      menuToggle.setAttribute("aria-label", open ? "Open navigation" : "Close navigation");
    });
    primaryNav.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
    document.addEventListener("click", (event) => {
      if (!primaryNav.contains(event.target) && !menuToggle.contains(event.target)) closeMenu();
    });
  }

  // YouTube player: load on approach, play when visible, pause when scrolled away.
  // A browser may block unmuted autoplay. In that case, fall back to muted autoplay
  // and offer a small, translated sound button; YouTube's own volume/fullscreen controls stay enabled.
  const selectedVideoId = currentLang === "ta" ? YOUTUBE_VIDEO_IDS.ta : YOUTUBE_VIDEO_IDS.default;
  const videoFrame = document.getElementById("video-frame");
  const youtubePlayerMount = document.getElementById("youtube-player");
  const videoPlaceholder = document.getElementById("video-placeholder");
  const soundButton = document.getElementById("video-sound-button");
  const soundButtonLabels = {
    ar: "تشغيل الصوت · 60٪", bg: "Включи звука · 60%", hr: "Uključi zvuk · 60%",
    en: "Enable sound · 60%", fr: "Activer le son · 60 %", de: "Ton einschalten · 60 %",
    hi: "आवाज़ चालू करें · 60%", hu: "Hang bekapcsolása · 60%", it: "Attiva audio · 60%",
    kn: "ಧ್ವನಿಯನ್ನು ಆನ್ ಮಾಡಿ · 60%", ko: "소리 켜기 · 60%", lt: "Įjungti garsą · 60 %",
    ml: "ശബ്ദം ഓണാക്കുക · 60%", pl: "Włącz dźwięk · 60%", pt: "Ativar som · 60%",
    ro: "Activează sunetul · 60%", ru: "Включить звук · 60%", es: "Activar sonido · 60%",
    ta: "ஒலியை இயக்கவும் · 60%", te: "ధ్వనిని ఆన్ చేయండి · 60%", uk: "Увімкнути звук · 60%"
  };

  if (selectedVideoId && videoFrame && youtubePlayerMount) {
    let player = null;
    let apiPromise = null;
    let playerCreating = false;
    let inView = false;
    let userPaused = false;
    let pauseRequestedByScroll = false;
    let mutedFallbackActive = false;
    let mutedFallbackAttempted = false;

    if (soundButton) soundButton.textContent = soundButtonLabels[currentLang] || soundButtonLabels.en;

    function loadYouTubeAPI() {
      if (window.YT && typeof window.YT.Player === "function") return Promise.resolve(window.YT);
      if (apiPromise) return apiPromise;

      apiPromise = new Promise((resolve, reject) => {
        const previousReady = window.onYouTubeIframeAPIReady;
        window.onYouTubeIframeAPIReady = () => {
          if (typeof previousReady === "function") {
            try { previousReady(); } catch (_error) { /* Do not block this player. */ }
          }
          resolve(window.YT);
        };

        let apiScript = document.querySelector('script[src="https://www.youtube.com/iframe_api"]');
        if (!apiScript) {
          apiScript = document.createElement("script");
          apiScript.src = "https://www.youtube.com/iframe_api";
          apiScript.async = true;
          apiScript.onerror = () => {
            apiScript.remove();
            apiPromise = null;
            reject(new Error("The YouTube player could not be loaded."));
          };
          document.head.appendChild(apiScript);
        }
      });
      return apiPromise;
    }

    function beginPlayback() {
      if (!player || userPaused || !inView) return;
      try {
        // Do not reset mute or volume here: a viewer's own YouTube control choices
        // should be respected when playback resumes after scrolling away and back.
        player.playVideo();
      } catch (_error) {
        // Native YouTube controls remain available if scripted playback is unavailable.
      }
    }

    async function createPlayerWhenNeeded() {
      if (player || playerCreating || !inView) return;
      playerCreating = true;
      try {
        await loadYouTubeAPI();
        if (!inView || player) {
          playerCreating = false;
          return;
        }

        const playerVars = {
          autoplay: 0,
          controls: 1,
          enablejsapi: 1,
          fs: 1,
          iv_load_policy: 3,
          playsinline: 1,
          rel: 0
        };
        if (location.protocol === "http:" || location.protocol === "https:") {
          playerVars.origin = location.origin;
        }

        player = new window.YT.Player("youtube-player", {
          width: "100%",
          height: "100%",
          videoId: selectedVideoId,
          playerVars,
          events: {
            onReady: (event) => {
              playerCreating = false;
              const activePlayer = event.target;
              activePlayer.setVolume(60);
              activePlayer.unMute();
              const iframe = activePlayer.getIframe();
              iframe.title = currentLang === "ta"
                ? "வேதமாணவர் சமூகத்தின் நித்ரா மேட்ரிமோனி பதிவு வழிகாட்டுக் காணொளி"
                : "Bible Students Community — Nithra Matrimony registration guide";
              iframe.setAttribute("allow", "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share");
              iframe.setAttribute("allowfullscreen", "");
              if (videoPlaceholder) videoPlaceholder.hidden = true;
              if (inView && !userPaused) beginPlayback();
            },
            onStateChange: (event) => {
              const states = window.YT && window.YT.PlayerState;
              if (!states) return;
              if (event.data === states.PLAYING) {
                userPaused = false;
                if (player && !player.isMuted()) {
                  mutedFallbackActive = false;
                  if (soundButton) soundButton.hidden = true;
                }
              } else if (event.data === states.PAUSED) {
                if (pauseRequestedByScroll) pauseRequestedByScroll = false;
                else userPaused = true;
              }
            },
            onAutoplayBlocked: () => {
              if (!player || mutedFallbackAttempted) return;
              mutedFallbackAttempted = true;
              mutedFallbackActive = true;
              try {
                player.mute();
                player.setVolume(60);
                player.playVideo();
              } catch (_error) { /* The visitor can use the native play control. */ }
              if (soundButton) soundButton.hidden = false;
            },
            onError: () => {
              playerCreating = false;
              if (videoPlaceholder) videoPlaceholder.hidden = false;
              const small = videoPlaceholder?.querySelector("small");
              if (small) small.textContent = currentLang === "ta"
                ? "காணொளியை ஏற்ற முடியவில்லை. பின்னர் மீண்டும் முயற்சிக்கவும்."
                : "The video could not be loaded. Please try again later.";
              if (soundButton) soundButton.hidden = true;
            }
          }
        });
      } catch (_error) {
        playerCreating = false;
        apiPromise = null;
        const small = videoPlaceholder?.querySelector("small");
        if (small) small.textContent = currentLang === "ta"
          ? "YouTube காணொளியை ஏற்ற முடியவில்லை. இணைய இணைப்பைச் சரிபார்க்கவும்."
          : "The YouTube player could not load. Please check your connection.";
      }
    }

    if (soundButton) {
      soundButton.addEventListener("click", () => {
        if (!player) return;
        try {
          player.unMute();
          player.setVolume(60);
          player.playVideo();
          mutedFallbackActive = false;
          soundButton.hidden = true;
        } catch (_error) {
          // Leave the button visible so the visitor can retry.
        }
      });
    }

    if ("IntersectionObserver" in window) {
      const videoObserver = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (entry.target !== videoFrame) continue;
          const nowInView = entry.isIntersecting && entry.intersectionRatio >= 0.45;
          if (nowInView && !inView) {
            inView = true;
            if (player) beginPlayback();
            else createPlayerWhenNeeded();
          } else if (!nowInView && inView) {
            inView = false;
            if (player) {
              const state = player.getPlayerState();
              const states = window.YT && window.YT.PlayerState;
              if (states && (state === states.PLAYING || state === states.BUFFERING)) {
                pauseRequestedByScroll = true;
                player.pauseVideo();
              }
            }
          }
        }
      }, { threshold: [0, 0.2, 0.45, 0.7] });
      videoObserver.observe(videoFrame);
    } else {
      // Older browsers still get the player and its normal controls, without scroll autoplay.
      const manualStart = document.createElement("button");
      manualStart.className = "video-sound-button";
      manualStart.type = "button";
      manualStart.textContent = currentLang === "ta" ? "காணொளியை இயக்கவும்" : "Load video";
      videoFrame.insertAdjacentElement("afterend", manualStart);
      manualStart.addEventListener("click", () => {
        inView = true;
        createPlayerWhenNeeded();
        manualStart.remove();
      });
    }
  }

  // PayPal link remains inactive until the owner adds a valid HTTPS PayPal URL.
  const paypalLink = document.getElementById("paypal-link");
  if (paypalLink) {
    const configured = String(PAYPAL_URL || "").trim();
    let safeUrl = "";
    try {
      const parsed = new URL(configured);
      if (parsed.protocol === "https:" && /(^|\.)paypal\.(com|me)$/i.test(parsed.hostname)) safeUrl = parsed.href;
    } catch (_error) { /* Keep disabled. */ }
    if (safeUrl) {
      paypalLink.href = safeUrl;
      paypalLink.target = "_blank";
      paypalLink.rel = "noopener noreferrer";
      paypalLink.classList.remove("is-unconfigured");
      paypalLink.removeAttribute("aria-disabled");
    } else {
      paypalLink.addEventListener("click", (event) => {
        event.preventDefault();
        showToast(document.documentElement.lang === "ta" ? "script.js கோப்பில் PayPal இணைப்பைச் சேர்க்கவும்." : "Add the PayPal URL in script.js first.");
      });
    }
  }

  // Screenshot lightbox. The supplied screenshots themselves are not modified.
  const imageDialog = document.getElementById("image-dialog");
  const imageDialogImg = document.getElementById("image-dialog-img");
  const imageCaption = document.getElementById("image-dialog-caption");
  const imageButtons = Array.from(document.querySelectorAll(".shot-preview, .app-listing-thumb"));
  let activeImage = -1;
  const showImage = (index) => {
    if (!imageButtons.length || !imageDialogImg) return;
    activeImage = (index + imageButtons.length) % imageButtons.length;
    const button = imageButtons[activeImage];
    imageDialogImg.src = button.dataset.shot || "";
    imageDialogImg.alt = button.dataset.caption || "Nithra Matrimony screenshot";
    if (imageCaption) imageCaption.textContent = button.dataset.caption || "Nithra Matrimony screenshot";
    if (imageDialog && !imageDialog.open) imageDialog.showModal();
  };
  imageButtons.forEach((button, index) => button.addEventListener("click", () => showImage(index)));
  document.getElementById("image-dialog-close")?.addEventListener("click", () => imageDialog?.close());
  document.getElementById("image-prev")?.addEventListener("click", () => showImage(activeImage - 1));
  document.getElementById("image-next")?.addEventListener("click", () => showImage(activeImage + 1));
  imageDialog?.addEventListener("click", (event) => { if (event.target === imageDialog) imageDialog.close(); });

  // Share the current localized page.
  document.getElementById("share-button")?.addEventListener("click", async () => {
    const data = { title: document.title, text: document.title, url: window.location.href };
    if (navigator.share) {
      try { await navigator.share(data); }
      catch (error) { if (error?.name !== "AbortError") showToast("Could not share this page. Please copy its link."); }
      return;
    }
    try {
      await navigator.clipboard.writeText(data.url);
      showToast("Page link copied.");
    } catch (_error) { showToast("Sharing is not available in this browser."); }
  });
})();
