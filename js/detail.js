document.addEventListener("DOMContentLoaded", function () {
  // 1. Ambil ID dari URL
  const params = new URLSearchParams(window.location.search);
  const placeId = params.get("id");

  // 2. Ambil data dari database berdasarkan ID
  const placeData = database[placeId];

  // 3. Jika data tidak ditemukan, tampilkan pesan error
  if (!placeData) {
    document.querySelector(".detail-main .container").innerHTML =
      "<h1>Sorry, recommendation not found.</h1><p>Please go back to the recommendations page and try again.</p>";
    return;
  }

  // 4. Isi halaman dengan data yang ditemukan
  // Judul dan Tipe
  document.title = `Detail - ${placeData.name}`;
  document.getElementById("detail-name").textContent = placeData.name;
  document.getElementById("detail-type").textContent = placeData.type;
  document.querySelector(
    ".hero-detail-section"
  ).style.backgroundImage = `linear-gradient(to top, rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.6)), url('${
    placeData.gallery[0] || "img/gallery/default-hero.jpg"
  }')`;

  // Header Info Box
  document.getElementById(
    "detail-location-header"
  ).textContent = ` ${placeData.location}`;
  document
    .getElementById("detail-location-header")
    .insertAdjacentHTML("afterbegin", '<i class="fas fa-map-marker-alt"></i>');

  // Kontak
  const addressEl = document.getElementById("detail-address");
  addressEl.textContent = ` ${placeData.address}`;
  addressEl.insertAdjacentHTML(
    "afterbegin",
    '<i class="fas fa-map-marker-alt"></i>'
  );

  // Tentang Kami & Terapi
  document.getElementById("detail-about").textContent = placeData.about;
  const therapiesList = document.getElementById("detail-therapies");
  therapiesList.innerHTML = ""; // Kosongkan daftar dulu
  placeData.services.forEach((service) => {
    const span = document.createElement("span");
    span.textContent = service;
    therapiesList.appendChild(span);
  });

  // 5. Isi Galeri Foto
  const photoTourPlaceholder = document.getElementById(
    "photo-tour-placeholder"
  );
  const photoCountEl = document.getElementById("photo-count");
  let currentImageIndex = 0;

  function updatePhotoTourImage() {
    if (placeData.gallery && placeData.gallery.length > 0) {
      photoTourPlaceholder.style.backgroundImage = `url('${placeData.gallery[currentImageIndex]}')`;
      photoCountEl.innerHTML = `<i class="fas fa-camera"></i> ${
        currentImageIndex + 1
      }/${placeData.gallery.length}`;
    }
  }

  if (photoTourPlaceholder) {
    updatePhotoTourImage();

    photoTourPlaceholder
      .querySelector(".next-arrow")
      .addEventListener("click", () => {
        currentImageIndex = (currentImageIndex + 1) % placeData.gallery.length;
        updatePhotoTourImage();
      });

    photoTourPlaceholder
      .querySelector(".prev-arrow")
      .addEventListener("click", () => {
        currentImageIndex =
          (currentImageIndex - 1 + placeData.gallery.length) %
          placeData.gallery.length;
        updatePhotoTourImage();
      });
  }

  // 6. Isi Bagian Fasilitas
  const facilitiesGrid = document.getElementById("facilities-grid");
  if (
    facilitiesGrid &&
    placeData.facilities &&
    placeData.facilities.length > 0
  ) {
    placeData.facilities.forEach((facility) => {
      const item = document.createElement("div");
      item.innerHTML = `
        <i class="fas ${facility.icon}"></i>
        ${facility.name}
      `;
      facilitiesGrid.appendChild(item);
    });
  }

  // 7. Inisialisasi Peta Lokasi
  if (placeData.coordinates) {
    const map = L.map("map").setView(placeData.coordinates, 15); // Angka 15 adalah level zoom

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(map);

    L.marker(placeData.coordinates)
      .addTo(map)
      .bindPopup(`<b>${placeData.name}</b><br>${placeData.location}`)
      .openPopup();
  }

  // 8. Isi Bagian Testimoni
  const testimonialsContainer = document.getElementById(
    "testimonials-container"
  );
  if (
    testimonialsContainer &&
    placeData.testimonials &&
    placeData.testimonials.length > 0
  ) {
    placeData.testimonials.forEach((testimonial) => {
      const card = document.createElement("div");
      card.className = "testimonial-card";

      card.innerHTML = `
        <p class="testimonial-text">
          <span class="lang-en">"${testimonial.quote_en}"</span>
          <span class="lang-id" style="display:none">"${testimonial.quote_id}"</span>
        </p>
        <p class="testimonial-author">- ${testimonial.author}</p>
      `;

      testimonialsContainer.appendChild(card);
    });
  }

  // 9. Atur link tombol booking
  const bookButton = document.getElementById("book-now-button");
  if (bookButton) bookButton.href = `booking.html?id=${placeId}`;

  // 10. Isi "We Support" list
  const supportedList = document.getElementById("detail-supported-list");
  if (supportedList && placeData.supported_therapies) {
    placeData.supported_therapies.forEach((therapy) => {
      const li = document.createElement("li");
      li.innerHTML = `<i class="fas fa-check-circle"></i> ${therapy}`;
      supportedList.appendChild(li);
    });
  }

  // 11. Isi Services list
  const servicesListContainer = document.getElementById("services-list");
  if (servicesListContainer && placeData.services_detail) {
    placeData.services_detail.forEach((service) => {
      const item = document.createElement("div");
      item.className = "service-item";
      item.innerHTML = `<span>${service.name}</span><button class="read-more-btn">Read More</button>`;
      servicesListContainer.appendChild(item);
    });
  }
});
