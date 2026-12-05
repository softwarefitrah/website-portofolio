/* =========================================================
   Portofolio Fitra — main.js
   Berisi: menu mobile, filter karya, reveal on scroll,
   rotator teks hero, form kontak (mailto), dan tahun footer.
   ========================================================= */

(function () {
  "use strict";

  /* ---------- 1. Menu mobile ---------- */
  const navToggle = document.getElementById("navToggle");
  const siteNav = document.getElementById("siteNav");

  function closeNav() {
    if (!siteNav || !navToggle) return;
    siteNav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Buka menu");
  }

  if (navToggle && siteNav) {
    navToggle.addEventListener("click", () => {
      const open = siteNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(open));
      navToggle.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
    });

    siteNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeNav);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeNav();
    });
  }

  /* ---------- 2. Filter karya ---------- */
  const filterButtons = document.querySelectorAll(".filter-btn");
  const workCards = document.querySelectorAll(".work-card");
  const worksEmpty = document.getElementById("worksEmpty");
  const filterBar = document.getElementById("filterBar");

  // Kalau belum ada karya: sembunyikan filter, tampilkan pesan kosong.
  if (filterBar && workCards.length === 0) filterBar.hidden = true;
  if (worksEmpty) worksEmpty.hidden = workCards.length !== 0;

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;

      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });

      let visible = 0;
      workCards.forEach((card) => {
        const show = filter === "all" || card.dataset.cat === filter;
        card.classList.toggle("is-hidden", !show);
        if (show) {
          visible += 1;
          // animasi kecil saat muncul kembali
          card.style.animation = "none";
          void card.offsetWidth;
          card.style.animation = "fadeUp 0.35s ease both";
        }
      });

      if (worksEmpty) worksEmpty.hidden = visible !== 0;
    });
  });

  /* ---------- 3. Reveal on scroll ---------- */
  const revealItems = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealItems.forEach((el) => io.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add("is-visible"));
  }

  /* ---------- 4. Rotator teks di hero ---------- */
  const rotator = document.getElementById("rotator");
  const roles = [
    "membangun antarmuka web",
    "merancang desain visual",
    "memproduksi konten media",
    "menulis karya akademik",
  ];
  let roleIndex = 0;

  if (rotator) {
    setInterval(() => {
      roleIndex = (roleIndex + 1) % roles.length;
      rotator.classList.remove("is-in");
      void rotator.offsetWidth;
      rotator.textContent = roles[roleIndex];
      rotator.classList.add("is-in");
    }, 3200);
  }

  /* ---------- 5. Header shadow saat scroll ---------- */
  const header = document.querySelector(".site-header");
  if (header) {
    const onScroll = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 10);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---------- 6. Highlight link nav aktif ---------- */
  const navLinks = Array.from(document.querySelectorAll('.site-nav a[href^="#"]'));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          navLinks.forEach((link) => {
            link.classList.toggle(
              "is-active",
              link.getAttribute("href") === `#${entry.target.id}`
            );
          });
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => navObserver.observe(s));
  }

  /* ---------- 7. Form kontak (mailto) ---------- */
  // Catatan: tanpa server, form akan membuka aplikasi email pengguna.
  // Ganti YOUR_EMAIL di bawah dengan email Anda.
  const YOUR_EMAIL = "email@contoh.com";
  const form = document.getElementById("contactForm");
  const formNote = document.getElementById("formNote");

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const message = form.message.value.trim();

      const subject = encodeURIComponent(`Pesan dari ${name} — Website Portofolio`);
      const body = encodeURIComponent(
        `Nama: ${name}\nEmail: ${email}\n\nPesan:\n${message}`
      );

      window.location.href = `mailto:${YOUR_EMAIL}?subject=${subject}&body=${body}`;

      if (formNote) {
        formNote.textContent = "Aplikasi email Anda akan terbuka. Terima kasih!";
      }
      form.reset();
    });
  }

  /* ---------- 8. Tombol & tautan kembali ke atas ---------- */
  const toTop = document.getElementById("toTop");
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)");

  function scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: prefersReduced.matches ? "auto" : "smooth",
    });
  }

  if (toTop) {
    const updateToTop = () => {
      toTop.hidden = window.scrollY < 420;
    };
    window.addEventListener("scroll", updateToTop, { passive: true });
    updateToTop();
    toTop.addEventListener("click", scrollToTop);
  }

  // Brand dan tautan footer "Kembali ke atas" memakai scroll halus yang pasti bekerja.
  document.querySelectorAll('a[href="#top"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      scrollToTop();
    });
  });

  /* ---------- 9. Tahun otomatis di footer ---------- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
