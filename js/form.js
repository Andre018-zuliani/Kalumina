document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("aiProfileForm");

  // --- Guardian Circle Button Logic ---
  const scaleButtons = document.querySelectorAll(".scale-btn");
  scaleButtons.forEach((button) => {
    button.addEventListener("click", () => {
      scaleButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");
    });
  });

  const binaryButtons = document.querySelectorAll(".btn-binary");
  binaryButtons.forEach((button) => {
    button.addEventListener("click", () => {
      binaryButtons.forEach((btn) => {
        btn.classList.remove("active", "yes", "no");
      });
      button.classList.add("active");
      if (button.dataset.value === "yes") {
        button.classList.add("yes");
      } else {
        button.classList.add("no");
      }
    });
  });

  // --- Form Submission Logic ---
  form.addEventListener("submit", async function (event) {
    // NOTE: Logika fetch ke backend dihapus dan diganti dengan logika lokal.
    event.preventDefault();

    if (validateForm()) {
      // Kumpulkan data dari form menjadi sebuah objek
      const userProfile = {
        childAge: form.elements.childAge.value,
        location: form.elements.location.value,
        specialConditions: form.elements.specialConditions.value,
        budget: form.elements.budget.value,
        priorityServices: form.elements.priorityServices.value,
        conditionKnowledge:
          document.querySelector(".scale-btn.active")?.dataset.value,
        hasConsulted:
          document.querySelector(".btn-binary.active")?.dataset.value,
      };

      // --- LOGIKA REKOMENDASI LOKAL (PENGGANTI BACKEND) ---
      // Pastikan file js/database.js sudah di-load di form.html
      // Untuk ini, kita perlu menambahkan <script src="js/database.js"></script> di form.html

      if (typeof database === "undefined") {
        alert(
          "Database file (js/database.js) is not loaded. Please check your HTML file."
        );
        return;
      }

      const allProviders = Object.keys(database).map((key) => ({
        providerId: key,
        ...database[key],
      }));

      const scoredProviders = allProviders.map((provider) => {
        let score = 0;
        const weights = {
          location: 15,
          priority: 12,
          budget: 8,
          specialCondition: 10,
        };

        // 1. Pencocokan Lokasi
        const providerCity = provider.location
          .split(",")[1]
          ?.trim()
          .toLowerCase();
        if (
          providerCity &&
          userProfile.location.includes(providerCity.split("-")[0])
        ) {
          score += weights.location;
        }

        // 2. Pencocokan Tipe Layanan Prioritas
        const typeMap = {
          schools: "school",
          therapy: "therapy",
          hospitals: "hospital",
          clinics: "clinic",
        };
        const priorityKeyword = typeMap[userProfile.priorityServices];
        if (
          priorityKeyword &&
          provider.type.toLowerCase().includes(priorityKeyword)
        ) {
          score += weights.priority;
        }

        // 3. Pencocokan Budget (asumsi dari data statis)
        const budgetMap = {
          "Joyin: The Children's Centre": "3-5jt",
          "Akari Autism Center (Rawasari Branch)": "1-3jt",
          "Autism Recovery Network": ">5jt",
          "JCDC (My Jakarta Child Development Center)": "3-5jt",
        };
        const providerBudget = budgetMap[provider.name];
        if (providerBudget && providerBudget === userProfile.budget) {
          score += weights.budget;
        }

        // 4. Pencocokan Kondisi Spesifik
        const conditionMap = {
          asd: ["aba", "autism", "sensory"],
          adhd: ["behavioral", "attention"],
          "down-syndrome": ["developmental", "speech"],
        };
        const relevantServices =
          conditionMap[userProfile.specialConditions] || [];
        if (
          provider.services.some((service) =>
            relevantServices.some((keyword) =>
              service.toLowerCase().includes(keyword)
            )
          )
        ) {
          score += weights.specialCondition;
        }

        return { ...provider, score };
      });

      // Urutkan provider berdasarkan skor
      const recommendedProviders = scoredProviders.sort(
        (a, b) => b.score - a.score
      );

      // Simpan hasil rekomendasi di localStorage
      localStorage.setItem(
        "recommendations",
        JSON.stringify(recommendedProviders.slice(0, 10)) // Ambil 10 terbaik
      );
      localStorage.setItem("userProfile", JSON.stringify(userProfile));

      // Arahkan ke halaman profilling
      window.location.href = "profilling.html";
    } else {
      // Tidak perlu alert lagi, karena pesan error akan muncul di bawah input
    }
  });

  function validateForm() {
    // Hapus pesan error sebelumnya dari elemen
    document
      .querySelectorAll(".form-group, .scale-buttons, .binary-buttons")
      .forEach((el) => el.classList.remove("error-highlight"));
    document
      .querySelectorAll(".error-message")
      .forEach((el) => (el.style.display = "none"));

    let isValid = true;

    // Fungsi helper untuk menandai error dan menampilkan pesan
    const markError = (element, message) => {
      isValid = false;
      // Menemukan parent .form-group atau elemen itu sendiri untuk diberi highlight
      const container = element.closest(
        ".form-group, .scale-buttons, .binary-buttons"
      );
      if (container) {
        container.classList.add("error-highlight");
        let errorEl = container.querySelector(".error-message");
        if (!errorEl) {
          errorEl = document.createElement("div");
          errorEl.className = "error-message";
          // Untuk radio/checkbox, letakkan setelah wrapper
          if (
            container.classList.contains("radio-wrapper") ||
            container.id === "conditions-wrapper" ||
            container.id === "services-wrapper"
          ) {
            container.parentNode.appendChild(errorEl);
          } else {
            container.appendChild(errorEl);
          }
        }
        errorEl.textContent = message;
        errorEl.style.display = "block";
      }
    };

    // Validasi custom buttons
    if (!document.querySelector(".scale-btn.active")) {
      markError(
        document.querySelector(".scale-buttons"),
        "Please select a value."
      );
    }
    if (!document.querySelector(".btn-binary.active")) {
      markError(
        document.querySelector(".binary-buttons"),
        "Please select an option."
      );
    }
    if (!document.getElementById("understand").checked) {
      markError(
        document.getElementById("understand"),
        "Please confirm you understand."
      );
    }

    // Validasi field standar
    const childAge = document.getElementById("child-age");
    if (childAge.value === "") markError(childAge, "Child's age is required.");

    const location = document.getElementById("location");
    if (location.value === "") markError(location, "Location is required.");

    if (!form.elements.specialConditions.value)
      markError(
        document.getElementById("conditions-wrapper"),
        "Please select a condition."
      );
    if (!form.elements.priorityServices.value)
      markError(
        document.getElementById("services-wrapper"),
        "Please select a priority service."
      );

    // Budget tidak wajib, jadi tidak divalidasi

    return isValid;
  }
});
