/* ============================================================
   Animasi & scroll halus: GSAP + ScrollTrigger + Lenis.
   Dipakai di dua halaman:
   - index.html      -> initHome()  (ada .hero)
   - menu-lain.html  -> initLain()  (tidak ada .hero)
   Kalau library gagal dimuat, atau pengguna mengaktifkan
   "kurangi gerak", halaman tetap jalan tanpa animasi.
   ============================================================ */

(function () {
  "use strict";

  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") return;

  gsap.registerPlugin(ScrollTrigger);

  var isHome = !!document.querySelector(".hero");

  // .card di CSS punya "transition: transform", yang bentrok dengan GSAP
  // (tiap frame GSAP ubah transform, CSS ikut nge-delay -> animasi patah-patah).
  // Jadi transition dimatikan selama animasi, lalu dikembalikan.
  function freeze(els) { Array.prototype.forEach.call(els, function (e) { e.style.transition = "none"; }); }
  function unfreeze(els) { Array.prototype.forEach.call(els, function (e) { e.style.transition = ""; }); }

  /* ============================================================
     Umum (kedua halaman): scroll halus Lenis
     ============================================================ */
  function initSmoothScroll() {
    if (typeof Lenis === "undefined") return;

    var lenis = new Lenis({
      duration: 1.15,
      easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); },
      smoothWheel: true
    });

    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(function (time) { lenis.raf(time * 1000); });
    gsap.ticker.lagSmoothing(0);

    // Link ke bagian halaman ikut jalan halus
    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
      a.addEventListener("click", function (e) {
        var id = a.getAttribute("href");
        if (!id || id.length < 2) return;
        var target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();
        lenis.scrollTo(target, { offset: -70 });
      });
    });
  }

  /* ============================================================
     Halaman utama (index.html)
     ============================================================ */
  function initHome() {
    /* ---------- intro hero ---------- */
    var intro = gsap.timeline({ defaults: { ease: "power3.out" } });
    intro
      .from(".header", { y: -30, opacity: 0,
        clearProps: "transform,opacity", duration: .8 })
      .from(".hero [data-hero]", { y: 40, opacity: 0,
        clearProps: "transform,opacity", duration: 1, stagger: .12 }, "-=.5")
      .from(".hero__frame", { scale: 1.12, opacity: 0,
        clearProps: "transform,opacity", duration: 1.6, ease: "expo.out" }, "-=1.1")
      .fromTo(".hero__sticker", { scale: 0, rotation: -25 }, { scale: 1, rotation: -5, duration: .9, ease: "back.out(1.8)" }, "-=.9")
      .from(".marquee-wrap", { opacity: 0,
        clearProps: "transform,opacity", duration: 1 }, "-=.6");

    gsap.to(".hero__sticker", { y: -10, duration: 2.2, repeat: -1, yoyo: true, ease: "sine.inOut" });

    /* ---------- parallax foto hero ---------- */
    gsap.fromTo(".hero__frame img", { yPercent: 0 }, {
      yPercent: 8,
      ease: "none",
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true }
    });

    gsap.to(".hero__bg", {
      y: -120,
      ease: "none",
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true }
    });

    /* ---------- judul & teks: muncul saat masuk layar ---------- */
    gsap.utils.toArray("[data-reveal]").forEach(function (el) {
      gsap.from(el, {
        y: 40,
        opacity: 0,
        clearProps: "transform,opacity",
        duration: 1,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 88%" }
      });
    });

    /* ---------- kartu menu: muncul berurutan ---------- */
    gsap.utils.toArray(".menu-grid").forEach(function (grid) {
      gsap.from(grid.children, {
        y: 70,
        opacity: 0,
        clearProps: "transform,opacity",
        duration: .9,
        stagger: .12,
        ease: "power3.out",
        onStart: function () { freeze(grid.children); },
        onComplete: function () { unfreeze(grid.children); },
        scrollTrigger: { trigger: grid, start: "top 84%" }
      });
    });

    /* ---------- cara pesan: langkah muncul bergantian ---------- */
    var stepsTl = gsap.timeline({
      scrollTrigger: { trigger: ".steps", start: "top 78%" }
    });
    stepsTl
      .from(".step", { y: 50, opacity: 0,
        clearProps: "transform,opacity", duration: .9, stagger: .2, ease: "power3.out" })
      .from(".steps__num", { scale: 0, rotation: -90, duration: .8, stagger: .2, ease: "back.out(2)" }, "<.15");

    /* ---------- galeri: kartu masuk + foto bergeser pelan ---------- */
    gsap.from(".gallery__item", {
      y: 60,
      opacity: 0,
      clearProps: "transform,opacity",
      scale: .96,
      duration: 1,
      stagger: .15,
      ease: "power3.out",
      scrollTrigger: { trigger: ".gallery", start: "top 82%" }
    });

    gsap.utils.toArray(".gallery__item img").forEach(function (img) {
      gsap.fromTo(img, { yPercent: -7 }, {
        yPercent: 7,
        ease: "none",
        scrollTrigger: { trigger: img, start: "top bottom", end: "bottom top", scrub: true }
      });
    });

    /* ---------- info lokasi: muncul berurutan ---------- */
    gsap.from(".info li", {
      y: 30,
      opacity: 0,
      clearProps: "transform,opacity",
      duration: .8,
      stagger: .12,
      ease: "power3.out",
      scrollTrigger: { trigger: ".info", start: "top 85%" }
    });

    /* ---------- tombol WA melayang: muncul pop ---------- */
    gsap.from(".fab", {
      scale: 0,
      clearProps: "transform",
      duration: .8,
      delay: 1.2,
      ease: "back.out(2)"
    });
  }

  /* ============================================================
     Halaman Menu Lainnya (menu-lain.html)
     ============================================================ */
  function initLain() {
    /* ---------- intro: header lalu judul halaman ---------- */
    var intro = gsap.timeline({ defaults: { ease: "power3.out" } });
    intro
      .from(".header", { y: -30, opacity: 0,
        clearProps: "transform,opacity", duration: .8 })
      .from(".kicker, .section__title, .section__lead", {
        y: 40, opacity: 0, clearProps: "transform,opacity", duration: 1, stagger: .12
      }, "-=.5");

    /* ---------- kartu menu: satu timeline per kartu ---------- */
    // Kartu masuk dulu, lalu judul, baris menu, dan tombol menyusul.
    // Semua dalam satu timeline supaya tidak ada animasi yang saling tabrakan.
    function animateCard(card, delay) {
      var tl = gsap.timeline({
        delay: delay,
        defaults: { ease: "power3.out" },
        onStart: function () { freeze([card]); },
        onComplete: function () { unfreeze([card]); }
      });
      tl
        .from(card, { y: 60, opacity: 0, clearProps: "transform,opacity", duration: .8 })
        .from(card.querySelector("h3"), { x: -20, opacity: 0, clearProps: "transform,opacity", duration: .6 }, "-=.5")
        .from(card.querySelectorAll(".row"), { x: -20, opacity: 0, clearProps: "transform,opacity", duration: .5, stagger: .05 }, "-=.4")
        .from(card.querySelector(".card__order"), { y: 14, opacity: 0, clearProps: "transform,opacity", duration: .5 }, "-=.2");
    }

    // Kartu yang masuk layar bersamaan (mis. 3 kolom di desktop) dikasih jeda bertahap
    ScrollTrigger.batch(".menu-grid .card", {
      start: "top 90%",
      once: true,
      onEnter: function (cards) {
        cards.forEach(function (card, i) { animateCard(card, i * .12); });
      }
    });

    /* ---------- footer ---------- */
    gsap.from(".footer .container > *", {
      y: 30,
      opacity: 0,
      clearProps: "transform,opacity",
      duration: .9,
      stagger: .12,
      ease: "power3.out",
      scrollTrigger: { trigger: ".footer", start: "top 92%" }
    });
  }

  /* ---------- mulai ---------- */
  initSmoothScroll();
  if (isHome) { initHome(); } else { initLain(); }

  // Hitung ulang posisi setelah gambar selesai dimuat
  window.addEventListener("load", function () { ScrollTrigger.refresh(); });
})();