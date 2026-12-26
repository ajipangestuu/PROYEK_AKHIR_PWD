// =========================
// 1. MOBILE NAVIGATION
// =========================

// Mengambil elemen tombol menu
const menuToggle = document.getElementById("menuToggle");

// Mengambil elemen navigasi
const navMenu = document.getElementById("navMenu");

// Ketika tombol menu diklik
menuToggle.addEventListener("click", function () {

    // Menambahkan atau menghapus class active
    navMenu.classList.toggle("active");

    // Mengubah icon menu
    if (navMenu.classList.contains("active")) {
        menuToggle.textContent = "✕";
    } else {
        menuToggle.textContent = "☰";
    }

});


// =========================
// 2. CLOSE MENU AFTER CLICK
// =========================

const navLinks = document.querySelectorAll(".nav-menu a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navMenu.classList.remove("active");

        menuToggle.textContent = "☰";

    });

});


// =========================
// 3. DYNAMIC COPYRIGHT YEAR
// =========================

const currentYear = document.getElementById("currentYear");

// Mengambil tahun dari sistem
currentYear.textContent = new Date().getFullYear();


console.log("Ngawi Travel berhasil dijalankan!");
console.log("Welcome to Ngawi, Rek!");



// =========================
// 5. DESTINATION FILTER
// =========================

// Mengambil semua elemen destinasi
const destinationCards = document.querySelectorAll(
    ".destination-card"
);

// Mengambil semua tombol filter
const filterButtons = document.querySelectorAll(
    ".filter-btn"
);

// Mengambil input pencarian
const searchInput = document.getElementById(
    "searchDestination"
);

// Mengambil pesan jika hasil tidak ditemukan
const emptyResult = document.getElementById(
    "emptyResult"
);


// Menyimpan kategori yang sedang dipilih
let selectedCategory = "all";


// Fungsi untuk melakukan filter
function filterDestinations() {

    // Mengambil kata kunci pencarian
    const keyword = searchInput.value.toLowerCase();

    // Menghitung jumlah hasil yang ditemukan
    let visibleCount = 0;


    destinationCards.forEach(function (card) {

        // Mengambil kategori destinasi
        const category = card.dataset.category;

        // Mengambil seluruh teks dalam card
        const destinationName = card.textContent.toLowerCase();


        // Memeriksa kategori
        const categoryMatch =
            selectedCategory === "all" ||
            category === selectedCategory;


        // Memeriksa kata kunci
        const searchMatch =
            destinationName.includes(keyword);


        // Menentukan apakah card ditampilkan
        if (categoryMatch && searchMatch) {

            card.style.display = "block";

            visibleCount++;

        } else {

            card.style.display = "none";

        }

    });


    // Menampilkan pesan jika tidak ada hasil
    if (visibleCount === 0) {

        emptyResult.style.display = "block";

    } else {

        emptyResult.style.display = "none";

    }

}


// Event ketika tombol kategori diklik
filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        // Menghapus active dari semua tombol
        filterButtons.forEach(function (btn) {

            btn.classList.remove("active");

        });


        // Memberikan active pada tombol terpilih
        button.classList.add("active");


        // Mengambil kategori dari tombol
        selectedCategory = button.dataset.filter;


        // Menjalankan filter
        filterDestinations();

    });

});


// Event ketika pengguna mengetik pencarian
searchInput.addEventListener("input", function () {

    filterDestinations();

});


// =========================
// 6. DESTINATION DETAIL MODAL
// =========================

// Mengambil elemen modal
const destinationModal = document.getElementById(
    "destinationModal"
);

// Mengambil tombol detail
const detailButtons = document.querySelectorAll(
    ".detail-button"
);


// Mengambil elemen isi modal
const modalTitle = document.getElementById("modalTitle");

const modalLocation = document.getElementById(
    "modalLocation"
);

const modalCategory = document.getElementById(
    "modalCategory"
);

const modalDescription = document.getElementById(
    "modalDescription"
);


// Mengambil tombol tutup
const closeModal = document.getElementById("closeModal");

const modalCloseButton = document.getElementById(
    "modalCloseButton"
);


// Event ketika tombol detail diklik
detailButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        // Mengambil data dari HTML
        const title = button.dataset.title;

        const location = button.dataset.location;

        const category = button.dataset.category;

        const description = button.dataset.description;


        // Memasukkan data ke dalam modal
        modalTitle.textContent = title;

        modalLocation.textContent = "📍 " + location;

        modalCategory.textContent = category;

        modalDescription.textContent = description;


        // Menampilkan modal
        destinationModal.classList.add("show");

    });

});


// Fungsi menutup modal
function hideDestinationModal() {

    destinationModal.classList.remove("show");

}


// Event tombol close
closeModal.addEventListener("click", hideDestinationModal);

modalCloseButton.addEventListener(
    "click",
    hideDestinationModal
);


// Menutup modal ketika area luar diklik
destinationModal.addEventListener("click", function (event) {

    if (event.target === destinationModal) {

        hideDestinationModal();

    }

});


// Menutup modal menggunakan tombol Escape
document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        hideDestinationModal();

    }

});


console.log("Destination Catalog berhasil dijalankan!");

// ======================================
// 7. PACKAGE DATA
// ======================================

// Array yang berisi kumpulan objek paket wisata

const tourPackages = [

    {
        id: 1,

        name: "Heritage Explorer",

        category: "History Trip",

        duration: 1,

        durationText: "1 Hari",

        capacity: "2 - 10 Orang",

        price: 149000,

        image: "assets/images/benteng.jpg",

        description:
            "Jelajahi sejarah Kabupaten Ngawi melalui bangunan bersejarah dan museum yang menyimpan cerita masa lalu.",

        destinations: [
            "Benteng Van den Bosch",
            "Museum Trinil"
        ],

        facilities: [
            "Transportasi wisata",
            "Tour guide",
            "Tiket masuk destinasi (simulasi)"
        ],

        itinerary: [
            {
                time: "08.00 WIB",
                activity: "Meeting Point",
                description: "Berkumpul dan persiapan perjalanan."
            },
            {
                time: "09.00 WIB",
                activity: "Benteng Van den Bosch",
                description: "Eksplorasi bangunan bersejarah dan berfoto."
            },
            {
                time: "12.00 WIB",
                activity: "Istirahat dan Makan Siang",
                description: "Waktu istirahat dan makan siang."
            },
            {
                time: "13.30 WIB",
                activity: "Museum Trinil",
                description: "Mengenal sejarah fosil dan kehidupan prasejarah."
            },
            {
                time: "16.00 WIB",
                activity: "Perjalanan Selesai",
                description: "Kembali ke meeting point."
            }
        ]
    },


    {
        id: 2,

        name: "Nature Escape",

        category: "Nature Trip",

        duration: 1,

        durationText: "1 Hari",

        capacity: "2 - 10 Orang",

        price: 229000,

        image: "assets/images/jamus.jpg",

        description:
            "Nikmati suasana alam Ngawi dengan hamparan kebun teh, udara sejuk, dan pemandangan alam yang menyegarkan.",

        destinations: [
            "Kebun Teh Jamus",
            "Srambang Park"
        ],

        facilities: [
            "Transportasi wisata",
            "Tour guide",
            "Tiket masuk destinasi (simulasi)",
            "Dokumentasi sederhana"
        ],

        itinerary: [
            {
                time: "07.00 WIB",
                activity: "Meeting Point",
                description: "Berkumpul dan persiapan perjalanan."
            },
            {
                time: "08.30 WIB",
                activity: "Kebun Teh Jamus",
                description: "Menikmati perkebunan teh dan pemandangan pegunungan."
            },
            {
                time: "12.00 WIB",
                activity: "Istirahat dan Makan Siang",
                description: "Waktu istirahat dan makan siang."
            },
            {
                time: "13.30 WIB",
                activity: "Srambang Park",
                description: "Menjelajahi kawasan wisata alam dan air terjun."
            },
            {
                time: "16.30 WIB",
                activity: "Perjalanan Selesai",
                description: "Kembali ke meeting point."
            }
        ]
    },


    {
        id: 3,

        name: "Ngawi Complete Trip",

        category: "Complete Trip",

        duration: 2,

        durationText: "2 Hari 1 Malam",

        capacity: "2 - 10 Orang",

        price: 599000,

        image: "assets/images/srambang.jpg",

        description:
            "Paket perjalanan lengkap untuk mengenal sisi sejarah dan keindahan alam Kabupaten Ngawi dalam satu perjalanan.",

        destinations: [
            "Benteng Van den Bosch",
            "Museum Trinil",
            "Kebun Teh Jamus",
            "Srambang Park"
        ],

        facilities: [
            "Transportasi wisata",
            "Tour guide",
            "Tiket masuk destinasi (simulasi)",
            "Penginapan 1 malam (simulasi)"
        ],

        itinerary: [
            {
                time: "Hari 1 - 08.00 WIB",
                activity: "Meeting Point",
                description: "Persiapan dan keberangkatan."
            },
            {
                time: "Hari 1 - 09.00 WIB",
                activity: "Benteng Van den Bosch",
                description: "Eksplorasi wisata sejarah Ngawi."
            },
            {
                time: "Hari 1 - 13.00 WIB",
                activity: "Museum Trinil",
                description: "Wisata edukasi sejarah prasejarah."
            },
            {
                time: "Hari 1 - 16.00 WIB",
                activity: "Check-in Penginapan",
                description: "Istirahat dan acara bebas."
            },
            {
                time: "Hari 2 - 08.00 WIB",
                activity: "Kebun Teh Jamus",
                description: "Menikmati keindahan perkebunan teh."
            },
            {
                time: "Hari 2 - 13.00 WIB",
                activity: "Srambang Park",
                description: "Menikmati wisata alam dan air terjun."
            },
            {
                time: "Hari 2 - 16.00 WIB",
                activity: "Perjalanan Selesai",
                description: "Kembali ke meeting point."
            }
        ]
    }

];


// ======================================
// 8. PACKAGE ELEMENTS
// ======================================

const packageGrid = document.getElementById("packageGrid");

const packageEmpty = document.getElementById("packageEmpty");

const packageFilters = document.querySelectorAll(".package-filter");


// Menyimpan paket yang sedang dipilih
// Variabel ini akan digunakan kembali pada Tahap 4.

let selectedPackage = null;


// ======================================
// 9. FORMAT CURRENCY
// ======================================

function formatRupiah(price) {

    return new Intl.NumberFormat("id-ID", {

        style: "currency",

        currency: "IDR",

        maximumFractionDigits: 0

    }).format(price);

}


// ======================================
// 10. DISPLAY PACKAGE
// ======================================

function displayPackages(packageList) {

    // Mengosongkan konten sebelumnya
    packageGrid.innerHTML = "";


    // Jika tidak ada paket
    if (packageList.length === 0) {

        packageEmpty.style.display = "block";

        return;

    }


    packageEmpty.style.display = "none";


    // Melakukan perulangan setiap paket
    packageList.forEach(function (tourPackage) {

        const card = document.createElement("article");

        card.className = "package-card";


        // Menambahkan label paket favorit
        let popularLabel = "";

        if (tourPackage.id === 2) {

            popularLabel = `
                <div class="popular-label">
                    🔥 FAVORIT REK!
                </div>
            `;

            card.classList.add("popular-package");

        }


        // Menampilkan data paket
        card.innerHTML = `

            ${popularLabel}

            <div class="package-image">

                <img
                    src="${tourPackage.image}"
                    alt="${tourPackage.name}"
                    onerror="this.style.display='none'"
                >

                <span class="package-tag">
                    ${tourPackage.category}
                </span>

            </div>


            <div class="package-content">

                <div class="package-duration">
                    🕒 ${tourPackage.durationText}
                </div>

                <h3>${tourPackage.name}</h3>

                <p class="package-description">
                    ${tourPackage.description}
                </p>


                <div class="package-destinations">

                    <strong>Destinasi:</strong>

                    <ul>

                        ${tourPackage.destinations.map(function (destination) {

                            return `<li>${destination}</li>`;

                        }).join("")}

                    </ul>

                </div>


                <div class="package-price">

                    <div>

                        <small>Mulai dari</small>

                        <h2>${formatRupiah(tourPackage.price)}</h2>

                        <small>/ orang</small>

                    </div>


                    <button
                        class="package-button"
                        data-action="detail"
                        data-id="${tourPackage.id}">

                        Detail Paket →

                    </button>

                </div>

            </div>

        `;


        // Memasukkan card ke dalam grid
        packageGrid.appendChild(card);

    });

}


// Menampilkan seluruh paket ketika halaman dibuka
displayPackages(tourPackages);


// ======================================
// 11. PACKAGE FILTER
// ======================================

packageFilters.forEach(function (button) {

    button.addEventListener("click", function () {


        // Menghapus class active
        packageFilters.forEach(function (filter) {

            filter.classList.remove("active");

        });


        // Mengaktifkan tombol terpilih
        button.classList.add("active");


        // Mengambil durasi dari tombol
        const duration = button.dataset.duration;


        // Menentukan paket yang akan ditampilkan
        let filteredPackages;


        if (duration === "all") {

            filteredPackages = tourPackages;

        } else {

            filteredPackages = tourPackages.filter(function (item) {

                return item.duration === Number(duration);

            });

        }


        // Menampilkan hasil filter
        displayPackages(filteredPackages);

    });

});


// ======================================
// 12. PACKAGE DETAIL MODAL
// ======================================

const packageModal = document.getElementById("packageModal");

const closePackageModal = document.getElementById("closePackageModal");

const detailPackageName = document.getElementById("detailPackageName");

const detailPackageCategory = document.getElementById("detailPackageCategory");

const detailPackageDescription = document.getElementById("detailPackageDescription");

const detailPackageDuration = document.getElementById("detailPackageDuration");

const detailPackageCapacity = document.getElementById("detailPackageCapacity");

const detailPackageDestinations = document.getElementById("detailPackageDestinations");

const detailPackageItinerary = document.getElementById("detailPackageItinerary");

const detailPackageFacilities = document.getElementById("detailPackageFacilities");

const detailPackagePrice = document.getElementById("detailPackagePrice");

const selectPackageButton = document.getElementById("selectPackageButton");


// ======================================
// 13. OPEN PACKAGE DETAIL
// ======================================

// Menggunakan event delegation karena card dibuat oleh JavaScript

packageGrid.addEventListener("click", function (event) {

    const button = event.target.closest('[data-action="detail"]');


    if (!button) {

        return;

    }


    // Mengambil ID paket
    const packageId = Number(button.dataset.id);


    // Mencari data paket berdasarkan ID
    const tourPackage = tourPackages.find(function (item) {

        return item.id === packageId;

    });


    if (!tourPackage) {

        return;

    }


    // Menampilkan informasi paket
    detailPackageName.textContent = tourPackage.name;

    detailPackageCategory.textContent = tourPackage.category;

    detailPackageDescription.textContent = tourPackage.description;

    detailPackageDuration.textContent = tourPackage.durationText;

    detailPackageCapacity.textContent = tourPackage.capacity;

    detailPackagePrice.textContent = formatRupiah(tourPackage.price);


    // Menampilkan destinasi
    detailPackageDestinations.innerHTML = "";

    tourPackage.destinations.forEach(function (destination) {

        const li = document.createElement("li");

        li.textContent = destination;

        detailPackageDestinations.appendChild(li);

    });


    // Menampilkan fasilitas
    detailPackageFacilities.innerHTML = "";

    tourPackage.facilities.forEach(function (facility) {

        const li = document.createElement("li");

        li.textContent = "✓ " + facility;

        detailPackageFacilities.appendChild(li);

    });


    // Menampilkan itinerary
    detailPackageItinerary.innerHTML = "";

    tourPackage.itinerary.forEach(function (schedule) {

        const itineraryItem = document.createElement("div");

        itineraryItem.className = "itinerary-item";

        itineraryItem.innerHTML = `

            <strong>${schedule.time} - ${schedule.activity}</strong>

            <p>${schedule.description}</p>

        `;

        detailPackageItinerary.appendChild(itineraryItem);

    });


    // Menyimpan paket yang sedang dilihat
    selectedPackage = tourPackage;


    // Menampilkan modal
    packageModal.classList.add("show");

});


// ======================================
// 14. CLOSE PACKAGE MODAL
// ======================================

function hidePackageModal() {

    packageModal.classList.remove("show");

}


closePackageModal.addEventListener("click", hidePackageModal);


packageModal.addEventListener("click", function (event) {

    if (event.target === packageModal) {

        hidePackageModal();

    }

});


document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        hidePackageModal();

    }

});


// ======================================
// 15. SELECT PACKAGE
// ======================================

selectPackageButton.addEventListener("click", function () {

   
/* ========================================
   16. BOOKING SYSTEM
======================================== */

// Mengambil elemen HTML
const bookingForm = document.getElementById("bookingForm");
const bookingPackage = document.getElementById("bookingPackage");
const customerName = document.getElementById("customerName");
const customerEmail = document.getElementById("customerEmail");
const customerPhone = document.getElementById("customerPhone");
const departureDate = document.getElementById("departureDate");
const participants = document.getElementById("participants");
const bookingNotes = document.getElementById("bookingNotes");

const bookingSuccess = document.getElementById("bookingSuccess");
const bookingSuccessMessage = document.getElementById("bookingSuccessMessage");

// Menyimpan data booking sementara
let pendingBooking = null;


// Mengatur tanggal minimum agar tidak bisa memilih tanggal lampau
const today = new Date();
const localToday = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

departureDate.min = localToday;


// Ketika tombol Pilih Paket diklik
selectPackageButton.addEventListener("click", () => {

    // Memastikan paket sudah dipilih
    if (!selectedPackage) {
        alert("Pilih paket wisata terlebih dahulu!");
        return;
    }

    // Mengisi nama paket secara otomatis
    bookingPackage.value = selectedPackage.name;

    // Mengatur jumlah peserta
    participants.value = 2;
    participants.min = 2;
    participants.max = 10;

    // Menyembunyikan modal menggunakan tombol close yang sudah ada
    closePackageModal.click();

    // Mengarahkan pengunjung ke formulir booking
    document.getElementById("booking").scrollIntoView({
        behavior: "smooth"
    });

    // Menampilkan paket yang dipilih di console
    console.log("Paket dipilih:", selectedPackage.name);
});


// Ketika formulir booking dikirim
bookingForm.addEventListener("submit", (event) => {

    // Mencegah halaman melakukan refresh
    event.preventDefault();


/* ========================================
   17. CHECKOUT SYSTEM
======================================== */

// Mengambil elemen checkout
const checkoutSection = document.getElementById("checkoutSection");

const checkoutPackageName = document.getElementById("checkoutPackageName");
const checkoutPackageDuration = document.getElementById("checkoutPackageDuration");
const checkoutCustomerName = document.getElementById("checkoutCustomerName");
const checkoutCustomerEmail = document.getElementById("checkoutCustomerEmail");
const checkoutCustomerPhone = document.getElementById("checkoutCustomerPhone");
const checkoutDepartureDate = document.getElementById("checkoutDepartureDate");
const checkoutParticipants = document.getElementById("checkoutParticipants");
const checkoutPrice = document.getElementById("checkoutPrice");
const checkoutTotal = document.getElementById("checkoutTotal");

const confirmPaymentButton = document.getElementById("confirmPaymentButton");
const cancelCheckoutButton = document.getElementById("cancelCheckoutButton");

const checkoutSuccess = document.getElementById("checkoutSuccess");


// Format tanggal Indonesia
function formatTanggal(tanggal) {
    return new Date(tanggal + "T00:00:00").toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric"
    });
}


// Menghitung total harga
function calculateTotal(price, participants) {
    return price * participants;
}


// Menangani pengiriman formulir booking
bookingForm.addEventListener("submit", (event) => {

    event.preventDefault();

    if (!selectedPackage) {
        alert("Silakan pilih paket wisata terlebih dahulu!");
        return;
    }

    const totalParticipants = Number(participants.value);

    if (totalParticipants < 2 || totalParticipants > 10) {
        alert("Jumlah peserta harus antara 2 sampai 10 orang!");
        return;
    }

    if (departureDate.value < localToday) {
        alert("Tanggal keberangkatan tidak boleh di masa lalu!");
        return;
    }

    // Membuat data booking
    pendingBooking = {
        bookingId: "NGW-" + Date.now(),
        packageName: selectedPackage.name,
        packageDuration: selectedPackage.durationText,
        packagePrice: selectedPackage.price,

        customerName: customerName.value.trim(),
        customerEmail: customerEmail.value.trim(),
        customerPhone: customerPhone.value.trim(),

        departureDate: departureDate.value,
        participants: totalParticipants,
        notes: bookingNotes.value.trim(),

        totalPrice: calculateTotal(
            selectedPackage.price,
            totalParticipants
        ),

        bookingStatus: "Menunggu Pembayaran"
    };

    // Mengisi ringkasan checkout
    checkoutPackageName.textContent = pendingBooking.packageName;

    checkoutPackageDuration.textContent =
        pendingBooking.packageDuration;

    checkoutCustomerName.textContent =
        pendingBooking.customerName;

    checkoutCustomerEmail.textContent =
        pendingBooking.customerEmail;

    checkoutCustomerPhone.textContent =
        pendingBooking.customerPhone;

    checkoutDepartureDate.textContent =
        formatTanggal(pendingBooking.departureDate);

    checkoutParticipants.textContent =
        pendingBooking.participants + " Orang";

    checkoutPrice.textContent =
        formatRupiah(pendingBooking.packagePrice);

    checkoutTotal.textContent =
        formatRupiah(pendingBooking.totalPrice);

    // Menampilkan checkout
    checkoutSection.style.display = "block";

    checkoutSuccess.style.display = "none";

    checkoutSection.scrollIntoView({
        behavior: "smooth"
    });

    console.log("Checkout:", pendingBooking);
});


// Tombol konfirmasi pembayaran simulasi
confirmPaymentButton.addEventListener("click", () => {

    if (!pendingBooking) {
        alert("Data booking tidak ditemukan!");
        return;
    }

    // Mengambil metode pembayaran
    const selectedPayment = document.querySelector(
        'input[name="paymentMethod"]:checked'
    );

    if (!selectedPayment) {
        alert("Silakan pilih metode pembayaran!");
        return;
    }

    const paymentMethod = selectedPayment.value;

    // Mengubah status booking
    pendingBooking.paymentMethod = paymentMethod;
    pendingBooking.bookingStatus = "Konfirmasi Simulasi Berhasil";

    // Mengisi bukti checkout
    document.getElementById("checkoutSuccessMessage").textContent =
        "Terima kasih, " + pendingBooking.customerName +
        ". Pesanan perjalanan " + pendingBooking.packageName +
        " telah dikonfirmasi dalam simulasi.";

    document.getElementById("receiptBookingId").textContent =
        pendingBooking.bookingId;

    document.getElementById("receiptPaymentMethod").textContent =
        paymentMethod;

    document.getElementById("receiptTotal").textContent =
        formatRupiah(pendingBooking.totalPrice);

    document.getElementById("receiptStatus").textContent =
        pendingBooking.bookingStatus;

    // Menampilkan hasil checkout
    checkoutSuccess.style.display = "block";

    // Menonaktifkan tombol agar tidak diklik berulang
    confirmPaymentButton.disabled = true;
    confirmPaymentButton.textContent = "Pesanan Dikonfirmasi";

    // Menampilkan data di console
    console.log("Transaksi Simulasi:", pendingBooking);

    checkoutSuccess.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });


    // ========================================
    // GENERATE INVOICE & E-TICKET
    // ========================================

    // Membuat nomor invoice
    const invoiceNumber = "INV-" + pendingBooking.bookingId;

    // Mengambil tanggal sekarang
    const invoiceDate = new Date().toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric"
    });

    // Mengisi data invoice
    document.getElementById("invoiceNumber").textContent =
        invoiceNumber;

    document.getElementById("invoiceDate").textContent =
        invoiceDate;

    document.getElementById("invoiceBookingId").textContent =
        pendingBooking.bookingId;

    document.getElementById("invoiceStatus").textContent =
        "Dikonfirmasi (Simulasi)";

    document.getElementById("invoiceCustomerName").textContent =
        pendingBooking.customerName;

    document.getElementById("invoiceCustomerEmail").textContent =
        pendingBooking.customerEmail;

    document.getElementById("invoiceCustomerPhone").textContent =
        pendingBooking.customerPhone;

    document.getElementById("invoicePackageName").textContent =
        pendingBooking.packageName;

    document.getElementById("invoiceParticipants").textContent =
        pendingBooking.participants + " orang";

    document.getElementById("invoicePrice").textContent =
        formatRupiah(pendingBooking.packagePrice);

    document.getElementById("invoiceSubtotal").textContent =
        formatRupiah(pendingBooking.totalPrice);

    document.getElementById("invoiceTotal").textContent =
        formatRupiah(pendingBooking.totalPrice);

    document.getElementById("invoicePaymentMethod").textContent =
        pendingBooking.paymentMethod;

    // Mengisi data E-Ticket
    document.getElementById("ticketCustomerName").textContent =
        pendingBooking.customerName;

    document.getElementById("ticketPackageName").textContent =
        pendingBooking.packageName;

    document.getElementById("ticketDepartureDate").textContent =
        formatTanggal(pendingBooking.departureDate);

    document.getElementById("ticketParticipants").textContent =
        pendingBooking.participants + " orang";

    document.getElementById("ticketBookingId").textContent =
        pendingBooking.bookingId;

    // Menampilkan invoice
    const invoiceSection = document.getElementById("invoiceSection");

    invoiceSection.style.display = "block";

    invoiceSection.scrollIntoView({
        behavior: "smooth"
    });


    alert("Konfirmasi simulasi berhasil!");
});


// Tombol membatalkan checkout
cancelCheckoutButton.addEventListener("click", () => {

    const confirmation = confirm(
        "Yakin ingin membatalkan checkout?"
    );

    if (!confirmation) {
        return;
    }

    pendingBooking = null;

    checkoutSection.style.display = "none";
    checkoutSuccess.style.display = "none";

    confirmPaymentButton.disabled = false;
    confirmPaymentButton.textContent = "Konfirmasi Pembayaran";

    document.getElementById("booking").scrollIntoView({
        behavior: "smooth"
    });
});

console.log("Checkout System berhasil dijalankan!");

});

console.log("Booking System berhasil dijalankan!");


});


console.log("Package Management berhasil dijalankan!");


/* ========================================
   18. PRINT INVOICE
======================================== */

const printInvoiceButton = document.getElementById(
    "printInvoiceButton"
);

printInvoiceButton.addEventListener("click", () => {

    if (!pendingBooking ||
        pendingBooking.bookingStatus !== "Konfirmasi Simulasi Berhasil") {

        alert("Invoice belum tersedia!");
        return;
    }

    window.print();

});

console.log("Invoice & E-Ticket berhasil dijalankan!");
