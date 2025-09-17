document.addEventListener("DOMContentLoaded", function () {
  // Ambil ID dari URL dan tampilkan nama pusat terapi
  const params = new URLSearchParams(window.location.search);
  const placeId = params.get("id");

  if (placeId && database[placeId]) {
    const placeData = database[placeId];
    const centerNameElement = document.getElementById("booking-for-center");
    if (centerNameElement) {
      centerNameElement.textContent = placeData.name;
    }
  } else {
    document.getElementById("booking-for-center").textContent =
      "Center not specified";
  }

  // Logika untuk tombol pilihan waktu
  const timeSlots = document.querySelectorAll(".time-slot");

  timeSlots.forEach((slot) => {
    slot.addEventListener("click", function () {
      // Hapus kelas 'active' dari semua tombol
      timeSlots.forEach((s) => s.classList.remove("active"));
      // Tambahkan kelas 'active' ke tombol yang diklik
      this.classList.add("active");
    });
  });

  // === LOGIKA UNTUK BIAYA KONSULTASI DINAMIS ===
  const consultationTypeSelect = document.getElementById("consultation-type");
  const consultationFeeElement = document.getElementById("consultation-fee");
  const totalFeeElement = document.getElementById("total-fee");

  const consultationFees = {
    "Initial Consultation": 150000,
    "Follow-up Session": 100000,
  };

  function formatCurrency(amount) {
    return `IDR ${amount.toLocaleString("id-ID")}`;
  }

  consultationTypeSelect.addEventListener("change", function () {
    const selectedType = this.value;
    const fee = consultationFees[selectedType] || 0;

    if (consultationFeeElement && totalFeeElement) {
      consultationFeeElement.textContent = formatCurrency(fee);
      totalFeeElement.textContent = formatCurrency(fee); // Untuk saat ini total sama dengan biaya konsultasi
    }
  });

  // Set nilai awal jika ada
  consultationTypeSelect.dispatchEvent(new Event("change"));

  // === LOGIKA UNTUK MENGISI DATE PICKER DINAMIS ===
  const daySelect = document.querySelector('.date-picker select[name="day"]');
  const monthSelect = document.querySelector(
    '.date-picker select[name="month"]'
  );
  const yearSelect = document.querySelector('.date-picker select[name="year"]');

  // 1. Isi Bulan
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  months.forEach((month, index) => {
    monthSelect.add(new Option(month, index + 1));
  });

  // 2. Isi Tahun (misalnya, tahun ini dan 2 tahun ke depan)
  const currentYear = new Date().getFullYear();
  for (let i = 0; i < 3; i++) {
    yearSelect.add(new Option(currentYear + i, currentYear + i));
  }

  // 3. Isi Hari (1-31)
  function populateDays() {
    daySelect.innerHTML = "<option disabled selected>DD</option>";
    for (let i = 1; i <= 31; i++) {
      daySelect.add(new Option(i, i));
    }
  }
  // Panggil fungsi untuk mengisi hari saat halaman dimuat
  populateDays();

  // Tambahkan event listener ke bulan dan tahun

  // === LOGIKA UNTUK MULTI-STEP FORM ===
  const prevBtn = document.querySelector(".btn-prev");
  const nextBtn = document.querySelector(".btn-next");
  const confirmBtn = document.querySelector(".btn-confirm");
  const steps = document.querySelectorAll(".step");
  const stepContents = document.querySelectorAll(".step-content");
  let currentStep = 1;

  function updateStepView() {
    // Sembunyikan semua konten
    stepContents.forEach((content) => content.classList.remove("active"));
    // Tampilkan konten yang sesuai
    document
      .querySelector(`.step-content[data-step="${currentStep}"]`)
      .classList.add("active");

    // Perbarui progress bar
    steps.forEach((step, index) => {
      if (index < currentStep) {
        step.classList.add("active");
      } else {
        step.classList.remove("active");
      }
    });

    // Atur visibilitas tombol
    prevBtn.style.display = currentStep === 1 ? "none" : "block";
    nextBtn.style.display = currentStep === 3 ? "none" : "block";
    confirmBtn.style.display = currentStep === 3 ? "block" : "none";

    // Atur layout tombol
    if (currentStep === 1) {
      nextBtn.style.gridColumn = "1 / -1"; // Tombol Next mengambil full width
    } else {
      nextBtn.style.gridColumn = "auto";
    }
  }

  nextBtn.addEventListener("click", () => {
    // Validasi langkah saat ini sebelum melanjutkan
    if (validateCurrentStep()) {
      if (currentStep < 3) {
        currentStep++;
        updateStepView();
      }
    } else {
      alert("Please fill out all required fields in this step.");
    }
  });

  prevBtn.addEventListener("click", () => {
    if (currentStep > 1) {
      currentStep--;
      updateStepView();
    }
  });

  // Inisialisasi tampilan awal
  updateStepView();

  // === LOGIKA UNTUK VALIDASI & SUBMIT FORM ===
  const bookingForm = document.getElementById("bookingForm");

  confirmBtn.addEventListener("click", function (e) {
    if (validateForm()) {
      // Jika valid, kumpulkan data untuk dikirim ke halaman sukses
      const params = new URLSearchParams();
      const placeId = new URLSearchParams(window.location.search).get("id");

      const day = daySelect.value;
      const month = monthSelect.options[monthSelect.selectedIndex].text;
      const year = yearSelect.value;
      const fullDate = `${day} ${month} ${year}`;

      const time = document.querySelector(".time-slot.active").textContent;
      const total = totalFeeElement.textContent.replace("IDR ", "");
      const guardianName = document.getElementById("guardian-name").value;
      const email = document.getElementById("email").value;
      const bookingId = `KLM-${new Date().getFullYear()}-${Math.floor(
        Math.random() * 1000
      )}`;

      params.append("id", placeId);
      params.append("date", fullDate);
      params.append("time", time);
      params.append("total", total);
      params.append("bookingId", bookingId);

      // Kirim email jika alamat email diisi
      if (email) {
        const templateParams = {
          to_name: guardianName,
          to_email: email,
          center_name: database[placeId]?.name || "N/A",
          booking_id: bookingId,
          booking_date: fullDate,
          booking_time: time,
          total_payment: totalFeeElement.textContent,
        };

        emailjs
          .send("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", templateParams)
          .then(
            function (response) {
              console.log("SUCCESS!", response.status, response.text);
            },
            function (error) {
              console.log("FAILED...", error);
            }
          );
      }

      window.location.href = `success.html?${params.toString()}`;
    } else {
      // Jika tidak valid, tampilkan pesan error
      alert("Please fill out all required fields marked with *");
    }
  });

  function validateCurrentStep() {
    if (currentStep === 1) {
      return validateStep1();
    } else if (currentStep === 2) {
      return validateStep2();
    } else if (currentStep === 3) {
      return validateStep3();
    }
    return true;
  }

  function validateForm() {
    let isValid = true;
    // Hapus semua error sebelumnya
    document
      .querySelectorAll(".error")
      .forEach((el) => el.classList.remove("error"));

    // Fungsi helper untuk menandai error
    const markError = (element) => {
      if (element) {
        element.classList.add("error");
        isValid = false;
      }
    };

    // Panggil validasi untuk semua langkah
    if (!validateStep1()) isValid = false;
    if (!validateStep2()) isValid = false;
    if (!validateStep3()) isValid = false;

    return isValid;
  }

  function validateStep1() {
    let isValid = true;
    const markError = (el) => {
      if (el) {
        el.classList.add("error");
        isValid = false;
      }
    };

    if (
      consultationTypeSelect.value ===
      "Select your preferred service consultation type"
    )
      markError(consultationTypeSelect);

    if (daySelect.value === "DD") markError(daySelect);
    if (monthSelect.value === "MM") markError(monthSelect);
    if (yearSelect.value === "YYYY") markError(yearSelect);

    if (!document.querySelector(".time-slot.active")) {
      document.querySelector(".time-slots").style.border =
        "2px solid var(--accent-red)";
      isValid = false;
    } else {
      document.querySelector(".time-slots").style.border = "none";
    }
    return isValid;
  }

  function validateStep2() {
    let isValid = true;
    const markError = (el) => {
      if (el) {
        el.classList.add("error");
        isValid = false;
      }
    };

    const guardianName = document.getElementById("guardian-name");
    if (guardianName.value.trim() === "") markError(guardianName);
    const childName = document.getElementById("child-name");
    if (childName.value.trim() === "") markError(childName);
    const whatsapp = document.getElementById("whatsapp");
    if (whatsapp.value.trim() === "") markError(whatsapp);
    return isValid;
  }

  function validateStep3() {
    let isValid = true;
    // Validasi untuk Child's Special Condition bisa ditambahkan di sini jika diperlukan

    if (!document.getElementById("agree").checked) isValid = false;
    return isValid;
  }
});
