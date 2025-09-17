document.addEventListener("DOMContentLoaded", function () {
  const profileContainer = document.getElementById("profileResultContainer");
  const summaryContainer = document.querySelector(".summary-card");

  // Ambil data dari localStorage (disimpan oleh form.js)
  const userProfile = JSON.parse(localStorage.getItem("userProfile"));

  // Jika tidak ada data, kembali ke form
  if (!userProfile) {
    profileContainer.innerHTML =
      "<p>No profile data found. Please fill out the form first.</p>";
    if (summaryContainer) summaryContainer.style.display = "none";
    return;
  }

  // Fungsi ini akan dipanggil oleh script.js setiap kali bahasa diganti
  window.updateProfillingTranslations = function (lang) {
    const translations = {
      en: {
        childInfo: "Child & Family Information",
        needsInfo: "Identified Needs & Services",
        childAge: "Child's Age:",
        location: "Location:",
        budget: "Monthly Budget:",
        conditions: "Special Conditions:",
        priority: "Priority Services:",
      },
      id: {
        childInfo: "Informasi Anak & Keluarga",
        needsInfo: "Kebutuhan & Layanan Teridentifikasi",
        childAge: "Usia Anak:",
        location: "Lokasi:",
        budget: "Anggaran Bulanan:",
        conditions: "Kondisi Khusus:",
        priority: "Layanan Prioritas:",
      },
    };

    document.querySelectorAll(".profile-card h2").forEach((el, i) => {
      el.textContent =
        i === 0 ? translations[lang].childInfo : translations[lang].needsInfo;
    });
    document.querySelectorAll(".profile-item-label").forEach((el, i) => {
      const keys = ["childAge", "location", "budget", "conditions", "priority"];
      el.textContent = translations[lang][keys[i]];
    });
  };

  // Fungsi untuk menampilkan data ke dalam HTML
  function renderProfile(data) {
    // Hapus loader
    profileContainer.innerHTML = "";

    // Format data untuk ditampilkan
    const specialCondition = data.specialConditions
      ? data.specialConditions.replace(/-/g, " ")
      : "Not provided";
    const priorityService = data.priorityServices
      ? data.priorityServices.replace(/-/g, " ")
      : "Not provided";

    const profileHTML = `
            <h2>Child & Family Information</h2>
            <div class="profile-item">
                <div class="profile-item-label">Child's Age:</div>
                <div class="profile-item-value">${data.childAge.replace(
                  "-",
                  " - "
                )} years old</div>
            </div>
            <div class="profile-item">
                <div class="profile-item-label">Location:</div>
                <div class="profile-item-value">${data.location}</div>
            </div>
             <div class="profile-item">
                <div class="profile-item-label">Monthly Budget:</div>
                <div class="profile-item-value">${
                  data.budget || "Not specified"
                }</div>
            </div>

            <h2>Identified Needs & Services</h2>
            <div class="profile-item">
                <div class="profile-item-label">Special Conditions:</div>
                <div class="profile-item-value"><ul><li>${specialCondition}</li></ul></div>
            </div>
            <div class="profile-item">
                <div class="profile-item-label">Priority Services:</div>
                <div class="profile-item-value"><ul><li>${priorityService}</li></ul></div>
            </div>
        `;

    profileContainer.innerHTML = profileHTML;
  }

  // Fungsi untuk mengisi kartu ringkasan
  function renderSummary(data) {
    const conditionMap = {
      asd: "Autism Spectrum Disorder",
      adhd: "ADHD",
      "down-syndrome": "Down Syndrome",
      "cerebral-palsy": "Cerebral Palsy",
      "learning-dis": "Learning Disabilities",
      "physical-dis": "Physical Disabilities",
    };

    const budgetMap = {
      "<1jt": "< Rp 1.000.000",
      "1-3jt": "Rp 1.000.000 - Rp 3.000.000",
      "3-5jt": "Rp 3.000.000 - Rp 5.000.000",
      ">5jt": "> Rp 5.000.000",
    };

    document.getElementById("summary-conditions").textContent =
      conditionMap[data.specialConditions] || "Not specified";
    document.getElementById("summary-location").textContent = data.location
      ? data.location
          .replace(/-/g, " ")
          .replace(/\b\w/g, (l) => l.toUpperCase())
      : "Not specified";
    document.getElementById("summary-budget").textContent =
      budgetMap[data.budget] || "Not specified";
  }

  // Tampilkan data setelah sedikit jeda untuk mensimulasikan "AI" bekerja
  setTimeout(() => {
    renderProfile(userProfile);
    renderSummary(userProfile);
  }, 1500); // Jeda 1.5 detik

  // Panggil terjemahan awal saat halaman dimuat
  const initialLang =
    document.querySelector(".lang-option.active")?.dataset.lang || "en";
  if (typeof window.updateProfillingTranslations === "function") {
    window.updateProfillingTranslations(initialLang);
  }
});
