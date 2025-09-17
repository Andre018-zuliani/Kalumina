document.addEventListener("DOMContentLoaded", function () {
  // ======================================================
  // BAGIAN 1: FUNGSI UNTUK CAROUSEL
  // ======================================================
  const carousels = document.querySelectorAll(".carousel");
  carousels.forEach((carousel) => {
    const content = carousel.querySelector(".carousel-content");
    const prevButton = carousel.querySelector(".prev");
    const nextButton = carousel.querySelector(".next");

    if (content && prevButton && nextButton) {
      // Event listener untuk tombol 'next'
      nextButton.addEventListener("click", () => {
        const scrollAmount =
          content.querySelector(".expert-card, .testimonial-card").offsetWidth +
          20;
        content.scrollBy({ left: scrollAmount, behavior: "smooth" });
      });

      // Event listener untuk tombol 'previous'
      prevButton.addEventListener("click", () => {
        const scrollAmount =
          content.querySelector(".expert-card, .testimonial-card").offsetWidth +
          20;
        content.scrollBy({ left: -scrollAmount, behavior: "smooth" });
      });
    }
  });

  // ======================================================
  // BAGIAN 2: FUNGSI UNTUK TERJEMAHAN BAHASA
  // ======================================================

  // Fungsi utama untuk mengubah bahasa
  function setLanguage(lang) {
    // Sembunyikan semua elemen teks dari kedua bahasa
    document.querySelectorAll(".lang-en, .lang-id").forEach((el) => {
      el.style.display = "none";
    });

    // Tampilkan hanya elemen teks dari bahasa yang dipilih
    document.querySelectorAll(`.lang-${lang}`).forEach((el) => {
      // Menggunakan 'inline-block' atau 'block' tergantung elemen aslinya
      // Ini mencegah beberapa elemen mengambil satu baris penuh jika tidak seharusnya
      const originalDisplay = el.tagName === "SPAN" ? "inline" : "block";
      el.style.display = originalDisplay;
    });

    // Atur bendera mana yang aktif (terlihat jelas) dan mana yang tidak
    document.querySelectorAll(".lang-option").forEach((btn) => {
      btn.classList.remove("active");
    });

    const activeBtn = document.querySelector(`[data-lang="${lang}"]`);
    if (activeBtn) {
      activeBtn.classList.add("active");
    }

    // Panggil fungsi terjemahan untuk halaman profilling jika ada
    if (typeof window.updateProfillingTranslations === "function") {
      window.updateProfillingTranslations(lang);
    }

    // Panggil fungsi terjemahan untuk halaman detail jika ada
    if (typeof window.updateDetailTranslations === "function") {
      window.updateDetailTranslations(lang);
    }
  }

  // Menambahkan 'event listener' pada setiap tombol bendera
  document.querySelectorAll(".lang-option").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault(); // Mencegah link berpindah halaman
      const selectedLang = btn.getAttribute("data-lang");
      setLanguage(selectedLang);
    });
  });

  // Atur bahasa default saat halaman pertama kali dibuka (Bahasa Inggris)
  setLanguage("en");

  // ======================================================
  // BAGIAN UNTUK NAVIGASI MOBILE
  // ======================================================
  const menuIcon = document.querySelector(".menu-icon");
  const mobileNav = document.getElementById("mobile-nav");
  const closeNavBtn = document.getElementById("close-nav-btn");
  const navLinks = document.querySelectorAll("#mobile-nav a");

  if (menuIcon && mobileNav && closeNavBtn) {
    const closeMenu = function () {
      mobileNav.style.width = "0";
    };

    // Fungsi untuk membuka menu
    menuIcon.addEventListener("click", function () {
      mobileNav.style.width = "280px"; /* Diubah menjadi lebar tetap */
    });

    // Fungsi untuk menutup menu
    closeNavBtn.addEventListener("click", closeMenu);

    // Fungsi untuk menutup menu saat link diklik
    navLinks.forEach((link) => link.addEventListener("click", closeMenu));
  }
});
