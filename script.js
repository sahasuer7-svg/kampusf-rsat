


const deals = [
    {
        id: 1,
        brand: "Örnek Kahve",
        title: "Öğrenci Kahve İndirimi",
        category: "Yemek",
        discount: "%20 İndirim",
        description: "Öğrenci belgesiyle kahve alışverişinde indirim.",
        image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=700",
        expiry: "2027-06-30"
    },
    {
        id: 2,
        brand: "Örnek Giyim",
        title: "Gençlere Özel Fırsat",
        category: "Giyim",
        discount: "%15 İndirim",
        description: "Seçili ürünlerde öğrencilere özel avantaj.",
        image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=700",
        expiry: "2027-05-30"
    },
    {
        id: 3,
        brand: "Örnek Teknoloji",
        title: "Teknoloji Alışverişi",
        category: "Teknoloji",
        discount: "%10 İndirim",
        description: "Seçili teknoloji ürünlerinde öğrenci indirimi.",
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=700",
        expiry: "2027-08-30"
    },
    {
        id: 4,
        brand: "Örnek Sinema",
        title: "Öğrenci Sinema Fırsatı",
        category: "Eğlence",
        discount: "%25 İndirim",
        description: "Öğrenci kimliğiyle sinema biletlerinde avantaj.",
        image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=700",
        expiry: "2027-07-30"
    },
    {
        id: 5,
        brand: "Örnek Eğitim",
        title: "Online Eğitim Avantajı",
        category: "Eğitim",
        discount: "%30 İndirim",
        description: "Seçili çevrim içi eğitimlerde öğrenci fırsatı.",
        image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=700",
        expiry: "2027-09-30"
    },
    {
        id: 6,
        brand: "Örnek Restoran",
        title: "Öğrenci Menü Fırsatı",
        category: "Yemek",
        discount: "%15 İndirim",
        description: "Öğrencilere özel avantajlı menü.",
        image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=700",
        expiry: "2027-06-15"
    }
];

// Favorileri kaydet
let favorites = JSON.parse(
    localStorage.getItem("kampusFavorites") || "[]"
);

let currentCategory = "Tümü";
let showingFavorites = false;

// Süresi dolmuş kampanyaları gizle
function getActiveDeals() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return deals.filter(deal => {
        const expiryDate = new Date(deal.expiry + "T00:00:00");
        return expiryDate >= today;
    });
}

// Kampanya kartlarını göster
function renderDeals(list) {
    const container = document.getElementById("deals-container");

    if (list.length === 0) {
        container.innerHTML = `
            <div class="empty-message">
                <h3>😕 Fırsat bulunamadı.</h3>
                <p>Başka bir kategori veya kelime deneyebilirsin.</p>
            </div>
        `;
        return;
    }

    container.innerHTML = list.map(deal => {
        const isFavorite = favorites.includes(deal.id);

        return `
            <article class="deal-card">

                <div class="deal-image">
                    <img
                        src="${deal.image}"
                        alt="${deal.title}"
                        onerror="this.style.display='none'"
                    >

                    <span class="discount-tag">
                        ${deal.discount}
                    </span>
                </div>

                <div class="deal-content">

                    <span class="deal-category">
                        ${deal.category}
                    </span>

                    <h3>${deal.brand}</h3>

                    <h4>${deal.title}</h4>

                    <p>${deal.description}</p>

                    <p class="expiry-date">
                        📅 Son tarih:
                        ${new Date(deal.expiry + "T00:00:00").toLocaleDateString("tr-TR")}
                    </p>

                    <div class="deal-footer">

                        <button
                            class="detail-button"
                            onclick="showDealDetails(${deal.id})">
                            Detayları gör →
                        </button>

                        <button
                            class="save-button"
                            onclick="toggleFavorite(${deal.id})"
                            aria-label="Favoriye ekle">
                            ${isFavorite ? "♥" : "♡"}
                        </button>

                    </div>

                </div>
            </article>
        `;
    }).join("");
}

// Favoriye ekleme ve çıkarma
function toggleFavorite(id) {
    if (favorites.includes(id)) {
        favorites = favorites.filter(item => item !== id);
    } else {
        favorites.push(id);
    }

    localStorage.setItem(
        "kampusFavorites",
        JSON.stringify(favorites)
    );

    updateFavoriteCount();
    applyFilters();
}

// Favori sayısını güncelle
function updateFavoriteCount() {
    document.getElementById("favorite-count").textContent =
        favorites.length;
}

// Kategori filtreleme
function filterCategory(category, button) {
    currentCategory = category;
    showingFavorites = false;

    document.querySelectorAll(".category-card").forEach(card => {
        card.classList.remove("active");
    });

    button.classList.add("active");

    applyFilters();
}

// Arama
function searchDeals() {
    showingFavorites = false;
    applyFilters();
}

// Filtreleme
function applyFilters() {
    const search = document.getElementById("search-input")
        .value.toLocaleLowerCase("tr-TR");

    // Önce süresi dolmamış kampanyaları al
    let filtered = getActiveDeals();

    // Favori filtresi
    if (showingFavorites) {
        filtered = filtered.filter(deal =>
            favorites.includes(deal.id)
        );
    }

    // Kategori filtresi
    if (currentCategory !== "Tümü") {
        filtered = filtered.filter(deal =>
            deal.category === currentCategory
        );
    }

    // Arama filtresi
    if (search) {
        filtered = filtered.filter(deal =>
            (
                deal.title + " " +
                deal.brand + " " +
                deal.category
            ).toLocaleLowerCase("tr-TR").includes(search)
        );
    }

    renderDeals(filtered);
}

// Favorileri göster
function showFavorites() {
    showingFavorites = true;
    currentCategory = "Tümü";

    document.querySelectorAll(".category-card").forEach(card => {
        card.classList.remove("active");
    });

    document.querySelector(".category-card").classList.add("active");

    document.getElementById("search-input").value = "";

    applyFilters();

    document.getElementById("firsatlar").scrollIntoView({
        behavior: "smooth"
    });
}

// Kampanya detaylarını göster
function showDealDetails(id) {
    const deal = getActiveDeals().find(item => item.id === id);

    if (!deal) {
        alert("Bu kampanyanın süresi dolmuştur.");
        return;
    }

    alert(
        deal.brand + "\n\n" +
        deal.title + "\n\n" +
        deal.description + "\n\n" +
        "İndirim: " + deal.discount + "\n" +
        "Son tarih: " +
        new Date(deal.expiry + "T00:00:00").toLocaleDateString("tr-TR") +
        "\n\n" +
        "Not: Bu örnek kampanyanın gerçekliği ve koşulları doğrulanmamıştır."
    );
}

// Sayfa açıldığında
document.addEventListener("DOMContentLoaded", function () {
    updateFavoriteCount();
    renderDeals(getActiveDeals());
});
