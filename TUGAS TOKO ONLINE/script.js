const daftarProduk = [
    {
        id: 1,
        nama: "Tiento Jersey Running Women East",
        harga: 169000,
        kategori: "Fashion",
        gambar: "images/produk1.jpeg",
        rating: 4.8,
        ulasan: 86
    },
    {
        id: 2,
        nama: "Adidas Adizero EVO SL",
        harga: 2600000,
        kategori: "Fashion",
        gambar: "images/produk2.jpeg",
        rating: 4.9,
        ulasan: 120
    },
    {
        id: 3,
        nama: "Tiento Baselayer Legging Sport Long Pants",
        harga: 262500,
        kategori: "Fashion",
        gambar: "images/produk3.jpeg",
        rating: 4.7,
        ulasan: 64
    },
    {
        id: 4,
        nama: "Garmin Fenix 5X",
        harga: 774000,
        kategori: "Elektronik",
        gambar: "images/produk4.PNG",
        rating: 4.8,
        ulasan: 52
    },
    {
        id: 5,
        nama: "Garmin HRM 200 Heart Rate Monitor",
        harga: 1376550,
        kategori: "Elektronik",
        gambar: "images/produk5.jpg",
        rating: 4.6,
        ulasan: 39
    },
    {
        id: 6,
        nama: "Headset Bluetoot Magnet Super Bass+",
        harga: 850000,
        kategori: "Elektronik",
        gambar: "images/produk6.jpeg",
        rating: 4.5,
        ulasan: 31
    },
    {
        id: 7,
        nama: "Tiento Running Sunglasses Polycarbonate Anti Silau Shield Series",
        harga: 234000,
        kategori: "Aksesoris",
        gambar: "images/produk7.jpeg",
        rating: 4.8,
        ulasan: 47
    },
    {
        id: 8,
        nama: "Mills Botol Minum Running Soft Flask A25 2501",
        harga: 79000,
        kategori: "Perlengkapan",
        gambar: "images/produk8.jpeg",
        rating: 4.7,
        ulasan: 28
    },
    {
        id: 9,
        nama: "WOMEN PULL ON N RUN BELT",
        harga: 207200,
        kategori: "Perlengkapan",
        gambar: "images/produk9.jpg",
        rating: 4.6,
        ulasan: 22
    },
    {
        id: 10,
        nama: "WINDCHASER 5L",
        harga: 549000,
        kategori: "Perlengkapan",
        gambar: "images/produk10.jpg",
        rating: 4.9,
        ulasan: 35
    },
    {
        id: 11,
        nama: "Asics Unisex Performance Visor -3043A140.700",
        harga: 349300,
        kategori: "Aksesoris",
        gambar: "images/produk11.jpg",
        rating: 4.7,
        ulasan: 19
    },
    {
        id: 12,
        nama: "WOMEN FLOWMOTION XT SHORT",
        harga: 349000,
        kategori: "Fashion",
        gambar: "images/produk12.jpg",
        rating: 4.8,
        ulasan: 41
    },
    {
        id: 13,
        nama: "Hijab Asics",
        harga: 599000,
        kategori: "Fashion",
        gambar: "images/produk13.jpg",
        rating: 4.6,
        ulasan: 17
    },
    {
        id: 14,
        nama: "Tiento Kaos Kaki Olahraga Lari Running Socks Kaoskaki Trail Run Futsal Gym Zestflow Anti Slip",
        harga: 89000,
        kategori: "Perlengkapan",
        gambar: "images/produk14.jpg",
        rating: 4.9,
        ulasan: 73
    }
];

// 2. Deklarasi variabel keranjang
let keranjang = [];

// 3. Fungsi formatRupiah
function formatRupiah(harga) {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0
    }).format(harga);
}

// Fungsi lihatProduk
function lihatProduk(id) {
    const produkDipilih = daftarProduk.find(function (item) {
        return item.id === id;
    });

    if (produkDipilih) {
        alert(
            "Nama Produk: " + produkDipilih.nama +
            "\nKategori: " + produkDipilih.kategori +
            "\nHarga: " + formatRupiah(produkDipilih.harga)
        );
    }
}

// 4. Fungsi tampilkanProduk
function tampilkanProduk(data = daftarProduk) {
    const wadahProduk = document.getElementById("daftar-produk");
    wadahProduk.innerHTML = "";

    if (data.length === 0) {
        wadahProduk.innerHTML = "<p class=\"pesan-kosong\">Produk tidak ditemukan.</p>";
        return;
    }

    data.forEach(function (item) {
        wadahProduk.innerHTML += `
            <div class="produk-card">
                <div>
                    <div class="gambar-wrapper">
                        <img src="${item.gambar}" alt="${item.nama}">
                    </div>

                    <span class="label-kategori">${item.kategori}</span>

                    <h3>${item.nama}</h3>

                    <div class="rating">
                        <span class="bintang">★★★★★</span>
                        <span class="nilai-rating">${item.rating}/5</span>
                        <span class="jumlah-ulasan">(${item.ulasan} ulasan)</span>
                    </div>

                    <p>${formatRupiah(item.harga)}</p>
                </div>

                <div class="aksi-produk">
                    <button onclick="tambahKeranjang(${item.id})">
                        Tambah ke Keranjang
                    </button>

                    <button class="btn-detail" onclick="lihatProduk(${item.id})">
                        Lihat Produk
                    </button>
                </div>
            </div>
        `;
    });
}

// 5. Fungsi filterProduk
function filterProduk() {
    const kataKunci = inputCari.value.toLowerCase();
    const kategoriDipilih = filterKategori.value;

    const hasilFilter = daftarProduk.filter(function (produk) {
        const cocokNama = produk.nama.toLowerCase().includes(kataKunci);

        const cocokKategori =
            kategoriDipilih === "semua" ||
            produk.kategori === kategoriDipilih;

        return cocokNama && cocokKategori;
    });

    // Sinkronkan tombol chip kategori
    const daftarChip = document.querySelectorAll("#kategori li");

    daftarChip.forEach(function (chip) {
        if (chip.getAttribute("data-kategori") === kategoriDipilih) {
            chip.classList.add("aktif");
        } else {
            chip.classList.remove("aktif");
        }
    });

    tampilkanProduk(hasilFilter);
}

// 6. Fungsi tambahKeranjang
function tambahKeranjang(id) {
    const produk = daftarProduk.find(function (item) {
        return item.id === id;
    });

    if (!produk) {
        return;
    }

    const produkAda = keranjang.find(function (item) {
        return item.id === id;
    });

    if (produkAda) {
        produkAda.jumlah++;
    } else {
        keranjang.push({
            id: produk.id,
            nama: produk.nama,
            harga: produk.harga,
            jumlah: 1
        });
    }

    tampilkanKeranjang();
}

// 7. Fungsi tampilkanKeranjang
function tampilkanKeranjang() {
    const wadahKeranjang = document.getElementById("daftar-keranjang");
    wadahKeranjang.innerHTML = "";

    if (keranjang.length === 0) {
        wadahKeranjang.innerHTML = "Belum ada produk.";
    } else {
        keranjang.forEach(function (item) {
            const subtotal = item.harga * item.jumlah;

            wadahKeranjang.innerHTML += `
                <div class="item-keranjang">
                    <div class="info-keranjang">
                        <p class="nama-item">${item.nama}</p>
                        <p>${formatRupiah(item.harga)} x ${item.jumlah}</p>
                        <p><strong>Subtotal: ${formatRupiah(subtotal)}</strong></p>
                    </div>

                    <div class="kontrol-keranjang">
                        <button onclick="kurangiJumlah(${item.id})">-</button>
                        <button onclick="tambahKeranjang(${item.id})">+</button>
                        <button class="btn-hapus" onclick="hapusKeranjang(${item.id})">Hapus</button>
                    </div>
                </div>
                <hr>
            `;
        });
    }

    hitungTotal();
}

// 8. Fungsi kurangiJumlah
function kurangiJumlah(id) {
    const produk = keranjang.find(function (item) {
        return item.id === id;
    });

    if (produk) {
        produk.jumlah--;

        if (produk.jumlah <= 0) {
            hapusKeranjang(id);
        } else {
            tampilkanKeranjang();
        }
    }
}

// 9. Fungsi hapusKeranjang
function hapusKeranjang(id) {
    keranjang = keranjang.filter(function (item) {
        return item.id !== id;
    });

    tampilkanKeranjang();
}

// 10. Fungsi hitungTotal
function hitungTotal() {
    let total = 0;
    let totalItem = 0;

    keranjang.forEach(function (item) {
        total += item.harga * item.jumlah;
        totalItem += item.jumlah;
    });

    document.getElementById("total-belanja").textContent = formatRupiah(total);

    const badgeKeranjang = document.getElementById("jumlah-keranjang");

    if (badgeKeranjang) {
        badgeKeranjang.textContent = totalItem;
    }
}

// 11. Event listener pencarian dan filter kategori
const inputCari = document.getElementById("input-cari");
const filterKategori = document.getElementById("filter-kategori");

inputCari.addEventListener("input", function () {
    filterProduk();
});

filterKategori.addEventListener("change", function () {
    filterProduk();
});

document.querySelectorAll("#kategori li").forEach(function (chip) {
    chip.addEventListener("click", function () {
        const kategoriDipilih = chip.getAttribute("data-kategori");
        filterKategori.value = kategoriDipilih;
        filterProduk();
    });
});

// 12. Pemanggilan awal tampilkanProduk
tampilkanProduk();

/* ===========================================
   CHECKOUT, VALIDASI, RINGKASAN & KONFIRMASI
   =========================================== */

const formCheckout = document.getElementById("form-checkout");

formCheckout.addEventListener("submit", function (event) {
    event.preventDefault();

    // Memeriksa apakah keranjang kosong
    if (keranjang.length === 0) {
        alert("Keranjang belanja masih kosong!");
        return;
    }

    const nama = document.getElementById("nama-pembeli").value.trim();
    const telepon = document.getElementById("telepon").value.trim();
    const alamat = document.getElementById("alamat").value.trim();
    const pembayaran = document.getElementById("pembayaran").value;
    const catatan = document.getElementById("catatan").value.trim();

    // Validasi nama
    if (nama === "") {
        alert("Nama lengkap harus diisi!");
        return;
    }

    // Validasi nomor telepon
    const polaTelepon = /^[0-9]{10,15}$/;

    if (!polaTelepon.test(telepon)) {
        alert("Nomor telepon harus terdiri dari 10-15 angka!");
        return;
    }

    // Validasi alamat
    if (alamat === "") {
        alert("Alamat pengiriman harus diisi!");
        return;
    }

    // Validasi metode pembayaran
    if (pembayaran === "") {
        alert("Silakan pilih metode pembayaran!");
        return;
    }

    tampilkanRingkasan(nama, telepon, alamat, pembayaran, catatan);
});

// Fungsi menampilkan ringkasan pesanan
function tampilkanRingkasan(nama, telepon, alamat, pembayaran, catatan) {
    const wadahRingkasan = document.getElementById("isi-ringkasan");
    let daftarItem = "";
    let total = 0;

    keranjang.forEach(function (item) {
        const subtotal = item.harga * item.jumlah;
        total += subtotal;

        daftarItem += `
            <p>
                ${item.nama}
                (${item.jumlah} x ${formatRupiah(item.harga)})
                = ${formatRupiah(subtotal)}
            </p>
        `;
    });

    wadahRingkasan.innerHTML = `
        <h3>Data Pembeli</h3>
        <p>Nama: ${nama}</p>
        <p>Telepon: ${telepon}</p>
        <p>Alamat: ${alamat}</p>

        <h3>Daftar Pesanan</h3>
        ${daftarItem}

        <h3>Total Pembayaran: ${formatRupiah(total)}</h3>
        <p>Metode Pembayaran: ${pembayaran}</p>
        <p>Catatan: ${catatan || "-"}</p>

        <button onclick="konfirmasiPesanan()">
            Konfirmasi Pesanan
        </button>
    `;

    const sectionRingkasan = document.getElementById("ringkasan-pesanan");
    sectionRingkasan.style.display = "block";
    sectionRingkasan.scrollIntoView({ behavior: "smooth" });
}

// Fungsi konfirmasi pesanan
function konfirmasiPesanan() {
    if (keranjang.length === 0) {
        alert("Keranjang belanja kosong!");
        return;
    }

    alert("Terima kasih! Pesanan Anda berhasil dibuat.");

    keranjang = [];
    tampilkanKeranjang();

    document.getElementById("ringkasan-pesanan").style.display = "none";
    document.getElementById("form-checkout").reset();
}