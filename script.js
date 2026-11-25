/* BIBLE STUDENTS COMMUNITY — MULTILINGUAL SITE SETTINGS
   Replace YOUTUBE_VIDEO with an 11-character YouTube ID or full URL.
   Add a secure PayPal URL to PAYPAL_URL when it is ready.
   Every language has a separate static page; language preference is remembered. */
const YOUTUBE_VIDEO = "REPLACE_WITH_YOUTUBE_VIDEO_ID";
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

  // YouTube: accepts an ID or a supported YouTube URL.
  function getYouTubeId(value) {
    const input = String(value || "").trim();
    if (!input || input.includes("REPLACE_WITH")) return "";
    if (/^[a-zA-Z0-9_-]{11}$/.test(input)) return input;
    try {
      const url = new URL(input);
      const host = url.hostname.replace(/^www\./, "");
      if (host === "youtu.be") return url.pathname.split("/").filter(Boolean)[0] || "";
      if (host === "youtube.com" || host.endsWith(".youtube.com") || host === "youtube-nocookie.com") {
        const value = url.searchParams.get("v");
        if (value) return value;
        const parts = url.pathname.split("/").filter(Boolean);
        const i = parts.findIndex((part) => ["embed", "shorts", "live"].includes(part));
        if (i >= 0) return parts[i + 1] || "";
      }
    } catch (_error) { /* Keep the placeholder for invalid values. */ }
    return "";
  }
  const youtubeId = getYouTubeId(YOUTUBE_VIDEO);
  const videoPlayer = document.getElementById("video-player");
  if (youtubeId && videoPlayer) {
    const iframe = document.createElement("iframe");
    iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(youtubeId)}?rel=0&modestbranding=1`;
    iframe.title = "Bible Students Community — Nithra Matrimony guide";
    iframe.loading = "lazy";
    iframe.referrerPolicy = "strict-origin-when-cross-origin";
    iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    iframe.allowFullscreen = true;
    videoPlayer.appendChild(iframe);
    document.getElementById("video-placeholder")?.setAttribute("hidden", "hidden");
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
