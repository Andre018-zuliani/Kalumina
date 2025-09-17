document.addEventListener("DOMContentLoaded", function () {
  const params = new URLSearchParams(window.location.search);

  const placeId = params.get("id");
  const bookingId = params.get("bookingId");
  const date = params.get("date");
  const time = params.get("time");
  const total = params.get("total");
  const centerName = database[placeId]?.name || "N/A";

  // Tampilkan data di halaman
  document.getElementById("booking-id").textContent = bookingId;
  document.getElementById("center-name").textContent = centerName;
  document.getElementById("booking-time").textContent = `${date} at ${time}`;
  document.getElementById("total-payment").textContent = `IDR ${total}`;

  if (placeId && database[placeId]) {
    const placeData = database[placeId];
    document.getElementById("center-name").textContent = placeData.name;
  } else {
    document.getElementById("center-name").textContent = "N/A";
  }

  // Logika untuk tombol unduh PDF
  const downloadButton = document.getElementById("download-pdf");
  downloadButton.addEventListener("click", function () {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    // Buat QR Code
    const qr = qrcode(0, "M"); // 'M' for medium error correction
    qr.addData(`Kalumina Booking ID: ${bookingId}`);
    qr.make();
    const qrCodeImage = qr.createDataURL(5, 5); // createDataURL(cellSize, margin)

    // Judul
    doc.setFontSize(22);
    doc.text("Booking Confirmation", 105, 20, null, null, "center");

    // Detail Pemesanan
    doc.setFontSize(12);
    doc.text(`Booking ID: ${bookingId}`, 20, 40);
    doc.text(`Center: ${centerName}`, 20, 50);
    doc.text(`Date & Time: ${date} at ${time}`, 20, 60);
    doc.text(`Total Payment: IDR ${total}`, 20, 70);

    // Tambahkan QR Code ke PDF
    doc.addImage(qrCodeImage, "PNG", 145, 40, 45, 45);

    // Simpan file
    doc.save(`Kalumina-Booking-${bookingId}.pdf`);
  });
});
