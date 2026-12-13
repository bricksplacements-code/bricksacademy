/* ============================================================
   BRICKS ACADEMY — interactions
   Set the checkout URLs below when enrollment goes live.
   ============================================================ */
const CHECKOUT = {
  vip: "",      // e.g. "https://www.skool.com/producer-pathway-vip-4416"
  academy: "",  // e.g. "https://goodmusicproducer.com/order-page1648134542108"
};

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- sticky nav ---------- */
const nav = $("#nav");
const onScroll = () => nav.classList.toggle("is-stuck", window.scrollY > 24);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

/* ---------- mobile menu ---------- */
const toggle = $(".nav__toggle");
const menu = $("#mobile-menu");
const setMenu = (open) => {
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  menu.hidden = !open;
  document.body.classList.toggle("menu-open", open);
};
toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
$$("a", menu).forEach((a) => a.addEventListener("click", () => setMenu(false)));
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") setMenu(false);
});
window.addEventListener("resize", () => {
  if (window.innerWidth > 1024 && toggle.getAttribute("aria-expanded") === "true") setMenu(false);
});

/* ---------- marquee: duplicate content for a seamless loop ---------- */
$$("[data-marquee]").forEach((wrap) => {
  const track = $(".marquee__track", wrap);
  if (!track) return;
  const items = [...track.children];
  items.forEach((el) => track.appendChild(el.cloneNode(true)));
});

/* ---------- reveal on scroll ---------- */
const revealTargets = [
  ...$$("[data-reveal]"),
  ...$$(".section__head"),
  ...$$(".card"),
  ...$$(".week"),
  ...$$(".quote"),
  ...$$(".shot"),
  ...$$(".steps li"),
  ...$$(".fit__col"),
  ...$$(".plan"),
];
revealTargets.forEach((el, i) => {
  el.setAttribute("data-reveal", "");
  el.style.transitionDelay = `${Math.min(i % 6, 5) * 45}ms`;
});

if ("IntersectionObserver" in window && !reduceMotion) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        io.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
  );
  revealTargets.forEach((el) => io.observe(el));
} else {
  revealTargets.forEach((el) => el.classList.add("is-in"));
}

/* ---------- count up ---------- */
const counters = $$("[data-count]");
const runCounter = (el) => {
  const target = parseFloat(el.dataset.count);
  const decimals = parseInt(el.dataset.decimals || "0", 10);
  const suffix = el.dataset.suffix || "";
  const duration = 1300;
  const start = performance.now();
  const tick = (now) => {
    const p = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    const value = (target * eased).toFixed(decimals);
    el.textContent = `${value}${suffix}`;
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
};

if ("IntersectionObserver" in window && !reduceMotion) {
  const co = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        runCounter(entry.target);
        co.unobserve(entry.target);
      });
    },
    { threshold: 0.6 }
  );
  counters.forEach((el) => co.observe(el));
}

/* ---------- film modal ---------- */
const film = $(".film");
const filmVideo = $(".film__video");
const openFilm = () => {
  film.hidden = false;
  document.body.classList.add("film-open");
  filmVideo.currentTime = 0;
  filmVideo.play().catch(() => {});
  $(".film__close").focus();
};
const closeFilm = () => {
  film.hidden = true;
  document.body.classList.remove("film-open");
  filmVideo.pause();
};
$$("[data-open-film]").forEach((btn) => btn.addEventListener("click", openFilm));
$$("[data-close-film]").forEach((btn) => btn.addEventListener("click", closeFilm));
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !film.hidden) closeFilm();
});

/* ---------- main film (video sales letter) ---------- */
const vsl = $(".vsl");
if (vsl) {
  const vslVideo = $(".vsl__video", vsl);
  const vslPlay = $(".vsl__play", vsl);
  vslPlay.addEventListener("click", () => {
    vslVideo.controls = true;
    vslVideo.muted = false;
    vslVideo.play().catch(() => {});
  });
  vslVideo.addEventListener("play", () => vsl.classList.add("is-playing"));
  vslVideo.addEventListener("pause", () => vsl.classList.remove("is-playing"));
}

/* ---------- video review lightbox ---------- */
const player = $(".player");
const playerFrame = $("[data-player-frame]");
const openPlayer = (id, name) => {
  playerFrame.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1" title="Video review: ${name}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>`;
  player.hidden = false;
  document.body.classList.add("film-open");
  $(".player__close").focus();
};
const closePlayer = () => {
  player.hidden = true;
  playerFrame.innerHTML = "";
  document.body.classList.remove("film-open");
};
$$(".video[data-video]").forEach((card) => {
  card.addEventListener("click", () => {
    openPlayer(card.dataset.video, $("strong", card)?.textContent || "Bricks Academy");
  });
});
$$("[data-close-player]").forEach((el) => el.addEventListener("click", closePlayer));
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !player.hidden) closePlayer();
});

/* ---------- toast ---------- */
const toast = $(".toast");
let toastTimer;
const showToast = (msg) => {
  toast.textContent = msg;
  toast.hidden = false;
  requestAnimationFrame(() => toast.classList.add("is-on"));
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("is-on");
    setTimeout(() => (toast.hidden = true), 250);
  }, 3200);
};

/* ---------- checkout buttons ---------- */
$$("[data-plan]").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    const url = CHECKOUT[btn.dataset.plan];
    if (url) {
      btn.href = url;
      btn.target = "_blank";
      btn.rel = "noopener";
      return;
    }
    e.preventDefault();
    $("#join").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
    $("#email").focus({ preventScroll: true });
    showToast("Enrollment opens soon — leave your email and you'll be first in.");
  });
});

/* ---------- notify form ---------- */
const form = $("[data-notify]");
if (form) {
  const input = $("#email");
  const msg = $(".notify__msg", form);
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = input.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      msg.textContent = "Enter a valid email address.";
      msg.style.color = "var(--bad)";
      input.focus();
      return;
    }
    try {
      const list = JSON.parse(localStorage.getItem("bricks-waitlist") || "[]");
      if (!list.includes(email)) list.push(email);
      localStorage.setItem("bricks-waitlist", JSON.stringify(list));
    } catch {}
    form.classList.add("is-sent");
    msg.style.color = "var(--good)";
    msg.textContent = "You're on the list. Watch your inbox.";
    input.value = "";
    showToast("Saved. You'll hear from us when enrollment opens.");
  });
}

/* ---------- avatars ---------- */
$$(".avatar[data-initials]").forEach((el) => {
  el.textContent = el.dataset.initials;
});

/* ---------- year ---------- */
$$("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));

/* ---------- smooth anchor focus ---------- */
document.addEventListener("click", (e) => {
  const link = e.target.closest('a[href^="#"]');
  if (!link) return;
  const id = link.getAttribute("href");
  if (id.length < 2) return;
  const target = document.querySelector(id);
  if (!target) return;
  e.preventDefault();
  target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  history.replaceState(null, "", id);
});
