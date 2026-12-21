/* ==========================================================
   PAPA COIN · script.js

   TODO LO QUE NORMALMENTE QUERRÁS CAMBIAR ESTÁ EN CONFIG.
   No necesitas tocar nada más de este archivo.
   ========================================================== */

const CONFIG = {

  /* ---- IMAGEN DEL PERSONAJE ----
     Archivo de la portada (debe estar junto a index.html).
     Déjalo vacío ("") para usar la patata dibujada incluida en la web. */
  heroImage: "papa.webp",

  /* ---- DATOS DEL TOKEN ---- */
  tokenName: "PAPA COIN",
  ticker: "PAPA",
  blockchain: "Solana",

  /* ---- ESTADO DEL LANZAMIENTO ----
     tokenLive: false  →  MODO PRE-LAUNCH (el que pide tu brief):
        · aparece "PAPA IS NOT LIVE YET." y la sección de estado del lanzamiento
        · el contrato NO se muestra y el botón de compra queda desactivado
     tokenLive: true   →  MODO LANZADO: se muestra el contrato, se activa
        el botón BUY PAPA (portada y sección Buy PAPA) y se ocultan los avisos
        de pre-lanzamiento. Para que se active necesita también contractAddress
        y buyUrl rellenos. OJO: al lanzar, reescribe también las respuestas
        de la FAQ en index.html, que hoy dicen que PAPA no ha salido. */
  tokenLive: false,

  contractAddress: "DaLdQQ3yc22uZTXaNcw3TXzxBBuCVuvwx53QrS8ypump",   // Solo se muestra cuando tokenLive es true
  buyUrl: "https://pump.fun/coin/DaLdQQ3yc22uZTXaNcw3TXzxBBuCVuvwx53QrS8ypump",   // Solo se usa cuando tokenLive es true

  /* ---- TOKENOMICS ----
     No inventes cifras: déjalas como están hasta que sean oficiales. */
  tokenomics: {
    totalSupply: "COMING SOON",
    liquidity:   "COMING SOON",
    buyTax:      "TO BE ANNOUNCED",
    sellTax:     "TO BE ANNOUNCED"
  },

  /* ---- REDES SOCIALES ----
     Solo X y Telegram. Se usan en la portada, la sección Community, la FAQ
     y el pie de página. Para ocultar una, bórrala de esta lista. */
  socials: [
    { name: "X",        url: "https://x.com/LaPapaCoin",                icon: "x" },
    { name: "Telegram", url: "https://t.me/+I9l34ByfGe44MWFk",          icon: "telegram" }
  ]
};


/* ==========================================================
   A partir de aquí, el código que hace funcionar la web.
   ========================================================== */

// Iconos de redes (SVG de 24x24).
const SOCIAL_ICONS = {
  x: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z",
  telegram: "M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"
};

// ¿Está el token realmente disponible? Necesita las tres cosas a la vez.
const IS_LIVE = CONFIG.tokenLive
  && CONFIG.contractAddress.trim() !== ""
  && CONFIG.buyUrl.trim() !== "";

/* ---------- Estado de la web (pre-launch / live) ---------- */
function setupState() {
  document.body.dataset.state = IS_LIVE ? "live" : "prelaunch";
}

/* ---------- Imagen del personaje ---------- */
function setupHeroImage() {
  if (!CONFIG.heroImage) return; // se queda la patata SVG
  const box = document.getElementById("hero-character");
  const img = document.createElement("img");
  img.src = CONFIG.heroImage;
  img.alt = "PAPA, a potato dressed as the Pope";
  // Si la imagen falla al cargar, volvemos a mostrar la patata SVG
  const original = box.innerHTML;
  img.onerror = () => {
    box.innerHTML = original;
    box.parentElement.classList.remove("has-image");
  };
  box.innerHTML = "";
  box.appendChild(img);
  box.parentElement.classList.add("has-image"); // escenario cuadrado para la moneda
}

/* ---------- Redes sociales ---------- */
function socialUrl(name) {
  const s = CONFIG.socials.find((x) => x.name === name);
  return s ? s.url.trim() : "";
}

function setupSocials() {
  // Listas de iconos (portada y pie de página)
  document.querySelectorAll("[data-socials]").forEach((list) => {
    CONFIG.socials.forEach((s) => {
      const li = document.createElement("li");
      const a = document.createElement("a");
      a.setAttribute("aria-label", s.name);
      if (s.url.trim()) {
        a.href = s.url;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
      } else {
        a.href = "#home";
        a.classList.add("is-pending");
        a.title = s.name + " (link coming soon)";
      }
      a.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + (SOCIAL_ICONS[s.icon] || "") + '"/></svg>';
      li.appendChild(a);
      list.appendChild(li);
    });
  });

  // Enlaces de texto y botones marcados con data-social="X" / "Telegram"
  document.querySelectorAll("[data-social]").forEach((a) => {
    const url = socialUrl(a.dataset.social);
    if (!url) return; // sin URL: se queda como marcador, sin inventar enlaces
    a.href = url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
  });
}

/* ---------- Tokenomics, contrato y botones de compra ---------- */
function setupToken() {
  // Rellena los datos de la tabla de tokenomics
  const values = Object.assign({}, CONFIG.tokenomics, {
    tokenName: CONFIG.tokenName,
    ticker: CONFIG.ticker,
    blockchain: CONFIG.blockchain
  });
  document.querySelectorAll("[data-field]").forEach((el) => {
    const v = values[el.dataset.field];
    if (v) el.textContent = v;
  });

  const address = CONFIG.contractAddress.trim();
  const contractEl = document.getElementById("token-contract");
  const copyBtn = document.getElementById("copy-contract");
  const buyBtn = document.getElementById("buy-button");
  const buyNote = document.getElementById("buy-note");
  const heroBuy = document.getElementById("hero-buy");

  // Mientras no esté lanzado: no se muestra contrato ni hay enlaces de compra.
  if (!IS_LIVE) return;

  contractEl.textContent = address;
  copyBtn.disabled = false;
  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(address);
      copyBtn.textContent = "Copied!";
    } catch (e) {
      copyBtn.textContent = "Copy failed";
    }
    setTimeout(() => (copyBtn.textContent = "Copy"), 1800);
  });

  // Botones BUY PAPA: misma URL, pestaña nueva y enlace seguro
  [buyBtn, heroBuy].forEach((btn) => {
    if (!btn) return;
    btn.href = CONFIG.buyUrl;
    btn.target = "_blank";
    btn.rel = "noopener noreferrer";
  });
  buyBtn.textContent = "Buy PAPA";
  buyBtn.classList.remove("btn-disabled");
  buyBtn.removeAttribute("aria-disabled");
  buyBtn.removeAttribute("tabindex");
  buyNote.textContent = "Always check that the contract matches the one shown in Tokenomics.";
}

/* ---------- FAQ (acordeón) ---------- */
function setupFaq() {
  const items = document.querySelectorAll(".faq-item");
  items.forEach((item) => {
    const btn = item.querySelector(".faq-q");
    btn.addEventListener("click", () => {
      const willOpen = !item.classList.contains("open");
      // Solo una pregunta abierta a la vez
      items.forEach((other) => {
        other.classList.remove("open");
        other.querySelector(".faq-q").setAttribute("aria-expanded", "false");
      });
      if (willOpen) {
        item.classList.add("open");
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });
}

/* ---------- Animaciones suaves al hacer scroll ---------- */
function setupReveal() {
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("in"));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
  els.forEach((el) => io.observe(el));
}

/* ---------- Año del pie de página ---------- */
function setupFooterYear() {
  document.getElementById("year").textContent = new Date().getFullYear();
}

setupState();
setupHeroImage();
setupSocials();
setupToken();
setupFaq();
setupReveal();
setupFooterYear();
