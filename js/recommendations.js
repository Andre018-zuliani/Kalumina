document.addEventListener("DOMContentLoaded", function () {
  // Ambil data dari localStorage atau gunakan semua data dari database.js
  let recommendations = JSON.parse(localStorage.getItem("recommendations"));

  // Jika tidak ada data rekomendasi di localStorage,
  // muat semua provider dari database sebagai fallback.
  if (!recommendations || recommendations.length === 0) {
    recommendations = Object.keys(database).map((key) => ({
      providerId: key,
      ...database[key],
    }));
  }

  const gridContainer = document.getElementById("recommendation-grid");
  const noResultsMessage = document.getElementById("no-results-message");

  // Filter elements
  const searchInput = document.getElementById("searchInput");
  const serviceFilter = document.getElementById("serviceFilter");
  const locationFilter = document.getElementById("locationFilter");
  const budgetFilter = document.getElementById("budgetFilter");

  // Fungsi untuk membuat satu kartu rekomendasi
  function createRecommendationCard(provider) {
    const card = document.createElement("div");
    card.className = "recommendation-card";

    const tagsHTML = (provider.services || [])
      .slice(0, 2)
      .map((tag) => `<span>${tag}</span>`)
      .join("");

    const budgetMap = {
      "Joyin: The Children's Centre": "Hubungi untuk detail",
      "Akari Autism Center (Rawasari Branch)": "Sesi individual & paket",
      "Autism Recovery Network": "Program intensif / paket",
      "JCDC (My Jakarta Child Development Center)": "Hubungi untuk detail",
    };
    const priceInfo = budgetMap[provider.name] || "N/A";

    card.innerHTML = `
      <img src="${provider.image}" alt="${provider.name}" class="card-image">
      <div class="card-content">
        <h3>${provider.name}</h3>
        <div class="rating"><i class="fas fa-star"></i> ${provider.rating}/5 (${provider.reviews})</div>
        <p class="location"><i class="fas fa-map-marker-alt"></i> ${provider.location}</p>
        <p class="price"><i class="fas fa-dollar-sign"></i> <strong>Price:</strong> ${priceInfo}</p>
        <div class="tags">
          ${tagsHTML}
        </div>
        <a href="detail.html?id=${provider.providerId}" class="details-button">See Details</a>
      </div>
    `;
    return card;
  }

  // Fungsi untuk menampilkan kartu berdasarkan data
  function displayRecommendations(providers) {
    gridContainer.innerHTML = ""; // Kosongkan grid

    if (providers.length === 0) {
      noResultsMessage.style.display = "block";
    } else {
      noResultsMessage.style.display = "none";
    }

    providers.forEach((provider) => {
      const card = createRecommendationCard(provider);
      gridContainer.appendChild(card);
    });
  }

  // Fungsi untuk mengisi filter
  function populateFilters() {
    const allLocations = new Set();
    const allServices = new Set();

    Object.values(database).forEach((provider) => {
      const city = provider.location.split(",")[1]?.trim();
      if (city) allLocations.add(city);
      provider.services.forEach((service) => allServices.add(service));
    });

    // Populate location filter
    locationFilter.innerHTML = '<option value="">All Locations</option>';
    allLocations.forEach((loc) => {
      locationFilter.add(new Option(loc, loc));
    });

    // Populate service filter
    serviceFilter.innerHTML = '<option value="">All Services</option>';
    allServices.forEach((service) => {
      serviceFilter.add(new Option(service, service));
    });

    // Populate budget filter
    budgetFilter.innerHTML = '<option value="">All Budgets</option>';
    budgetFilter.add(new Option("< Rp 1.000.000", "<1jt"));
    budgetFilter.add(new Option("Rp 1.000.000 - Rp 3.000.000", "1-3jt"));
    budgetFilter.add(new Option("Rp 3.000.000 - Rp 5.000.000", "3-5jt"));
    budgetFilter.add(new Option("> Rp 5.000.000", ">5jt"));
  }

  // Fungsi untuk menerapkan filter
  function applyFilters() {
    const searchTerm = searchInput.value.toLowerCase();
    const selectedService = serviceFilter.value;
    const selectedLocation = locationFilter.value;
    const selectedBudget = budgetFilter.value;

    const budgetMap = {
      "Joyin: The Children's Centre": "3-5jt",
      "Akari Autism Center (Rawasari Branch)": "1-3jt",
      "Autism Recovery Network": ">5jt",
      "JCDC (My Jakarta Child Development Center)": "3-5jt",
    };

    const filtered = recommendations.filter((provider) => {
      const providerBudget = budgetMap[provider.name];

      const matchesSearch = provider.name.toLowerCase().includes(searchTerm);
      const matchesService =
        !selectedService || provider.services.includes(selectedService);
      const matchesLocation =
        !selectedLocation || provider.location.includes(selectedLocation);
      const matchesBudget =
        !selectedBudget || providerBudget === selectedBudget;

      return (
        matchesSearch && matchesService && matchesLocation && matchesBudget
      );
    });

    displayRecommendations(filtered);
  }

  // Tambahkan event listeners
  searchInput.addEventListener("keyup", applyFilters);
  serviceFilter.addEventListener("change", applyFilters);
  locationFilter.addEventListener("change", applyFilters);
  budgetFilter.addEventListener("change", applyFilters);

  // Inisialisasi
  populateFilters();

  // Set filter awal berdasarkan profil pengguna jika ada
  const userProfile = JSON.parse(localStorage.getItem("userProfile"));
  if (userProfile) {
    if (userProfile.location) {
      const city = Object.values(database)
        .find((p) => p.providerId.includes(userProfile.location.split("-")[0]))
        ?.location.split(",")[1]
        .trim();
      if (city) locationFilter.value = city;
    }
    if (userProfile.budget) {
      budgetFilter.value = userProfile.budget;
    }
  }

  // Tampilkan semua rekomendasi pada awalnya
  applyFilters();
});
