// ===== Data untuk Modal =====
const brandData = {
    1: {
        title: "Nkie vs Nike",
        category: "Merek Tiruan Langsung",
        fakeImg: "gambar/Kw/Nkie.webp",
        originalImg: "gambar/Ori/nike.webp",
        indicators: [
            'Nama "Nkie" hampir identik pengucapan/visual dengan "Nike"',
            'Logo menyerupai swoosh atau font yang mirip',
            'Perubahan huruf minor tapi keseluruhan kesan merek sama'
        ],
        persamaan: "Ya — perubahan huruf minor tapi keseluruhan kesan merek sama sehingga publik mudah keliru",
        pasal: ["Pasal 4", "Pasal 6 (1)", "Pasal 83", "Pasal 90-92"],
        dampak: [
            "Konsumen tertipu kualitas produk",
            "Pemilik asli kehilangan reputasi & potensi penurunan penjualan",
            "Produsen palsu berisiko tindakan hukum"
        ],
        rekomendasi: [
            "Foto close-up logo & label, foto kemasan, lokasi penjualan, harga",
            "Bandingkan langsung dengan logo resmi",
            "Ajukan somasi / laporkan ke Direktorat KI atau marketplace"
        ],
        caption: "Nkie — Nama dimodifikasi, citra merek asli disalahgunakan (meniru Nike)"
    },
    2: {
        title: "Converse Tiruan",
        category: "Plagiat Visual",
        fakeImg: "gambar/Kw/converse.webp",
        originalImg: "gambar/Ori/converse.webp",
        indicators: [
            'Logo, bentuk label, atau nama ditiru',
            'Desain sepatu sangat menyerupai produk Converse asli',
            'Elemen visual (logo/label) sama pada pokoknya'
        ],
        persamaan: "Ya — elemen visual (logo/label) sama pada pokoknya",
        pasal: ["Pasal 4", "Pasal 6 (1)", "Pasal 83", "Pasal 90-92"],
        dampak: [
            "Kebingungan konsumen dalam memilih produk",
            "Risiko reputasi brand asli",
            "Kerugian ekonomi pada pemilik merek"
        ],
        rekomendasi: [
            "Dokumentasi foto dari berbagai sudut",
            "Tangkapan layar toko online, nomor SKU bila ada",
            "Laporkan ke marketplace & pemilik merek untuk tindakan penarikan"
        ],
        caption: "Sepatu bergaya Converse – logo dan desain meniru, membingungkan konsumen"
    },
    3: {
        title: "Dior Tiruan",
        category: "Plagiat Visual",
        fakeImg: "gambar/Kw/dior.webp",
        originalImg: "gambar/Ori/dior.webp",
        indicators: [
            'Penempatan nama/monogram mirip',
            'Warna dan motif packaging ikut ditiru',
            'Monogram/penulisan nama memberi kesan identik'
        ],
        persamaan: "Ya — monogram/penulisan nama memberi kesan identik dengan produk asli",
        pasal: ["Pasal 4", "Pasal 6 (1)", "Pasal 90-92"],
        dampak: [
            "Merugikan eksklusivitas brand premium",
            "Membahayakan konsumen (mutu tidak terjamin)",
            "Penurunan nilai merek di mata konsumen"
        ],
        rekomendasi: [
            "Foto detail jahitan/label, bandingkan monogram asli",
            "Simpan bukti pembelian/penjual",
            "Ajukan pengaduan ke enforcement merek"
        ],
        caption: "Dior tiruan — monogram & label meniru produk premium"
    },
    4: {
        title: "KatKot vs KitKat",
        category: "Look-alike Packaging",
        fakeImg: "gambar/Kw/katkot.webp",
        originalImg: "gambar/Ori/kitkat.webp",
        indicators: [
            'Kemasan berwarna & layout yang sangat mirip',
            'Nama diubah menjadi "KatKot" (mirip KitKat)',
            'Desain kemasan dan unsur visual mudah menimbulkan kebingungan'
        ],
        persamaan: "Ya — desain kemasan dan unsur visual mudah menimbulkan kebingungan",
        pasal: ["Pasal 4", "Pasal 6 (1)", "Pasal 83", "Pasal 94"],
        dampak: [
            "Konsumen bisa salah sangka tentang kualitas/asal produk",
            "Pemilik merek kehilangan distinctiveness",
            "Potensi bahaya kesehatan jika kualitas tidak terjamin"
        ],
        rekomendasi: [
            "Foto kemasan depan/belakang, bahan kemasan, barcode",
            "Catat lokasi penjualan",
            "Laporkan distributor & marketplace"
        ],
        caption: "KatKot — kemasan sengaja dibuat menyerupai KitKat untuk memanfaatkan reputasi"
    },
    5: {
        title: "Prongles vs Pringles",
        category: "Passing Off",
        fakeImg: "gambar/Kw/Prongles.webp",
        originalImg: "gambar/Ori/pringles.webp",
        indicators: [
            'Nama "Prongles" sangat mirip "Pringles"',
            'Bentuk tabung / ilustrasi mirip',
            'Nama & kemasan memberi kesan produk terkait'
        ],
        persamaan: "Ya — nama & kemasan memberi kesan produk terkait dengan merek asli",
        pasal: ["Pasal 4", "Pasal 6 (1)", "Pasal 90-92"],
        dampak: [
            "Menyesatkan konsumen",
            "Potensi klaim merek dagang internasional",
            "Kerugian ekonomi bagi pemilik merek asli"
        ],
        rekomendasi: [
            "Ambil foto kemasan lengkap",
            "Bandingkan logo & ilustrasi maskot, catat distributor",
            "Ajukan take-down di marketplace"
        ],
        caption: "Prongles — imitasi nama & kemasan Pringles; jelas memanfaatkan ketenaran"
    },
    6: {
        title: "New Balance Tiruan",
        category: "Merek Tiruan Langsung",
        fakeImg: "gambar/Kw/newbalance.webp",
        originalImg: "gambar/Ori/NewBalance.webp",
        indicators: [
            'Logo huruf atau simbol yang sangat mirip',
            'Nama identik (kadang huruf kecil/besar berubah)',
            'Kesan visual identik dengan produk asli'
        ],
        persamaan: "Ya — kesan visual identik dengan merek asli",
        pasal: ["Pasal 4", "Pasal 6 (1)", "Pasal 83"],
        dampak: [
            "Kerugian ekonomi pada pemilik merek",
            "Potensi kualitas buruk merusak citra brand",
            "Konsumen menerima produk inferior"
        ],
        rekomendasi: [
            "Foto label dalam sepatu, sol, kode produksi",
            "Kumpulkan bukti penjualan",
            "Laporkan ke pemilik merek dan marketplace"
        ],
        caption: "NewBalance (palsu) — logo & nama ditiru, membahayakan reputasi merek"
    },
    7: {
        title: "Reebok Tiruan",
        category: "Plagiat Visual",
        fakeImg: "gambar/Kw/reebok.webp",
        originalImg: "gambar/Ori/reebok.webp",
        indicators: [
            'Simbol dan tulisan merek meniru bentuk asli',
            'Logo disalin dengan sedikit modifikasi',
            'Kesan visual sama pada pokoknya'
        ],
        persamaan: "Ya — simbol dan tulisan merek meniru bentuk asli",
        pasal: ["Pasal 6 (1)", "Pasal 83", "Pasal 90-92"],
        dampak: [
            "Konsumen kemungkinan terbeli barang inferior",
            "Brand asli kehilangan kontrol merek",
            "Penurunan kepercayaan konsumen"
        ],
        rekomendasi: [
            "Foto tag/label & box, bukti penjual",
            "Ajukan complaint DMCA / takedown di marketplace",
            "Laporkan ke pemilik merek resmi"
        ],
        caption: "Reebok tiruan — logo disalin, berpotensi menipu konsumen"
    },
    8: {
        title: "Samba vs Adidas Samba",
        category: "Look-alike",
        fakeImg: "gambar/Kw/samba.webp",
        originalImg: "gambar/Ori/adidassamba.webp",
        indicators: [
            'Nama produk "Samba" & siluet sepatu khas meniru Adidas Samba',
            'Logo Adidas bisa dimodifikasi',
            'Desain khas produk merek terkenal digunakan ulang'
        ],
        persamaan: "Ya — desain khas produk merek terkenal digunakan ulang",
        pasal: ["Pasal 4", "Pasal 6 (1)", "Pasal 83"],
        dampak: [
            "Confusion di kalangan konsumen",
            "Penurunan nilai eksklusivitas model",
            "Kerugian ekonomi bagi Adidas"
        ],
        rekomendasi: [
            "Bandingkan pola jahitan & label",
            "Dokumentasikan perbedaan kualitas",
            "Laporkan ke pemilik merek"
        ],
        caption: "Samba imitasi — model & nama mirip Adidas Samba; meniru identitas produk"
    },
    9: {
        title: "Sunbucks vs Starbucks",
        category: "Passing Off",
        fakeImg: "gambar/Kw/Sunbucks.webp",
        originalImg: "gambar/Ori/supreme.webp",
        indicators: [
            'Nama "Sunbucks" menyerupai "Starbucks" (struktur & bunyi serupa)',
            'Kemungkinan logo & warna hijau meniru',
            'Tujuan jelas memanfaatkan ketenaran merek kafe internasional'
        ],
        persamaan: "Ya — tujuan jelas memanfaatkan ketenaran merek kafe internasional",
        pasal: ["Pasal 6 (1)", "Pasal 90-92", "Pasal 94"],
        dampak: [
            "Konsumen tertipu",
            "Reputasi brand internasional terpengaruh lokal",
            "Risiko kesehatan bila produk berbeda standar"
        ],
        rekomendasi: [
            "Foto storefront, menu, kemasan gelas, bukti online",
            "Hubungi manajemen merek asli",
            "Laporkan ke marketplace/platform iklan"
        ],
        caption: "Sunbucks — nama & gaya meniru Starbucks untuk menarik konsumen lokal"
    },
    10: {
        title: "Vans Tiruan",
        category: "Plagiat Visual",
        fakeImg: "gambar/Kw/vans.webp",
        originalImg: "gambar/Ori/vans.webp",
        indicators: [
            'Logo & tulisan "Vans" atau tampilan sol & label mirip',
            'Elemen logo dan desain produk menimbulkan kesan sama',
            'Kualitas material berbeda dari asli'
        ],
        persamaan: "Ya — elemen logo dan desain produk menimbulkan kesan sama",
        pasal: ["Pasal 6 (1)", "Pasal 83", "Pasal 90-92"],
        dampak: [
            "Konsumen menerima kualitas rendah",
            "Brand asli dirugikan secara ekonomi",
            "Mengaburkan batas antara asli & palsu"
        ],
        rekomendasi: [
            "Foto label air, jahitan, detail sol, kemasan",
            "Bandingkan dengan referensi resmi",
            "Laporkan ke marketplace"
        ],
        caption: "Vans tiruan — logo & desain disalin, mengaburkan batas antara asli & palsu"
    }
};


// ===== DOM Elements =====
const navbar = document.querySelector('.navbar');
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const filterBtns = document.querySelectorAll('.filter-btn');
const albumCards = document.querySelectorAll('.album-card');
const modal = document.getElementById('modal');
const modalBody = document.querySelector('.modal-body');
const modalClose = document.querySelector('.modal-close');
const backToTop = document.getElementById('backToTop');
const statNumbers = document.querySelectorAll('.stat-number');

// ===== Navigation =====
// Scroll effect for navbar
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    // Back to top button visibility
    if (window.scrollY > 500) {
        backToTop.classList.add('visible');
    } else {
        backToTop.classList.remove('visible');
    }
});

// Mobile menu toggle
navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu on link click
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Active nav link on scroll
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// ===== Filter Functionality =====
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Update active button
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.dataset.filter;

        albumCards.forEach(card => {
            if (filter === 'all' || card.dataset.category === filter) {
                card.classList.remove('hidden');
                card.style.animation = 'fadeInUp 0.5s ease forwards';
            } else {
                card.classList.add('hidden');
            }
        });
    });
});

// ===== Modal Functionality =====
albumCards.forEach(card => {
    card.addEventListener('click', () => {
        const id = card.dataset.id;
        const data = brandData[id];

        if (data) {
            openModal(data);
        }
    });
});

function openModal(data) {
    const pasalTags = data.pasal.map(p => `<span class="pasal-tag">${p}</span>`).join('');
    const indicators = data.indicators.map(i => `<li>${i}</li>`).join('');
    const dampak = data.dampak.map(d => `<li>${d}</li>`).join('');
    const rekomendasi = data.rekomendasi.map(r => `<li>${r}</li>`).join('');

    modalBody.innerHTML = `
        <div class="modal-header">
            <h2>${data.title}</h2>
            <span class="category-badge">${data.category}</span>
        </div>
        <div class="modal-images">
            <div class="modal-img-container fake">
                <img src="${data.fakeImg}" alt="Produk Palsu">
                <p><i class="fas fa-times-circle"></i> Produk Palsu/Tiruan</p>
            </div>
            <div class="modal-img-container original">
                <img src="${data.originalImg}" alt="Produk Asli">
                <p><i class="fas fa-check-circle"></i> Produk Asli</p>
            </div>
        </div>
        <div class="modal-analysis">
            <div class="analysis-section">
                <h3><i class="fas fa-search"></i> Indikator Pelanggaran</h3>
                <ul>${indicators}</ul>
            </div>
            <div class="analysis-section">
                <h3><i class="fas fa-balance-scale"></i> Persamaan Pada Pokoknya</h3>
                <p style="color: var(--gray-600); padding-left: 25px;">${data.persamaan}</p>
            </div>
            <div class="analysis-section">
                <h3><i class="fas fa-gavel"></i> Pasal UU Merek yang Relevan</h3>
                <div class="pasal-tags">${pasalTags}</div>
            </div>
            <div class="analysis-section">
                <h3><i class="fas fa-exclamation-triangle"></i> Dampak Pelanggaran</h3>
                <ul>${dampak}</ul>
            </div>
            <div class="analysis-section">
                <h3><i class="fas fa-clipboard-list"></i> Rekomendasi Bukti & Tindakan</h3>
                <ul>${rekomendasi}</ul>
            </div>
        </div>
        <div class="modal-footer">
            <p>"${data.caption}"</p>
        </div>
    `;

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

modalClose.addEventListener('click', closeModal);

modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeModal();
    }
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
        closeModal();
    }
});

// ===== Back to Top =====
backToTop.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ===== Counter Animation =====
function animateCounter(element) {
    const target = parseInt(element.dataset.count);
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;

    const timer = setInterval(() => {
        current += step;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

// Intersection Observer for counter animation
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

statNumbers.forEach(num => counterObserver.observe(num));

// ===== Scroll Reveal Animation =====
const revealElements = document.querySelectorAll('.album-card, .toc-card, .rekomendasi-card, .referensi-card, .kesimpulan-card, .stat-card');

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

revealElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.6s ease';
    revealObserver.observe(el);
});

// ===== Smooth Scroll for Anchor Links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ===== Initialize =====
document.addEventListener('DOMContentLoaded', () => {
    // Add loaded class to body for initial animations
    document.body.classList.add('loaded');
});
