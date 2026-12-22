//
const whatsappNumber = "201142871233";

let currentLang = "ar";
let currentCategory = "all";

// نصوص الترجمة (عربي / إنجليزي)
const translations = {
    ar: {
        nav_models: "الموديلات",
        nav_contact: "تواصل معنا",
        hero_title: 'اركب مكنتك الصح مع <span>Auto Dersh</span>',
        hero_desc: "أقوى تشكيلة موتسيكلات في مصر بأفضل الأسعار وحالة الزيرو. اختار الماركة اللي تناسبك واطلبها دلوقتي على الواتساب.",
        hero_btn: "تصفح الموتسيكلات",
        catalog_title: 'تشكيلة <span>Auto Dersh</span>',
        cat_all: "الكل",
        cat_dayun: "دايون (Dayun)",
        cat_hogan: "هوجان (Hogan)",
        cat_benelli: "بينيلي (Benelli)",
        cat_halawa: "حلاوة (Halawa)",
        cat_keeway: "كي واي (Keeway)",
        cat_sym: "اس واي ام (SYM)",
        footer_desc: "ثقة وجودة في عالم الموتسيكلات. كلمنا أو زورنا في المعرض.",
        footer_address: "شارع 6 أكتوبر، بجوار مسجد البقيع",
        footer_copy: "جميع الحقوق محفوظة © 2026 Auto Dersh للموتسيكلات",
        btn_wa: "اسأل على الواتساب",
        price_contact: "السعر: تواصل معنا"
    },
    en: {
        nav_models: "Models",
        nav_contact: "Contact",
        hero_title: 'Ride Your Dream Bike with <span>Auto Dersh</span>',
        hero_desc: "The strongest collection of motorcycles in Egypt at the best prices. Pick your brand and order directly on WhatsApp.",
        hero_btn: "Browse Bikes",
        catalog_title: '<span>Auto Dersh</span> Collection',
        cat_all: "All",
        cat_dayun: "Dayun",
        cat_hogan: "Hogan",
        cat_benelli: "Benelli",
        cat_halawa: "Halawa",
        cat_keeway: "Keeway",
        cat_sym: "SYM",
        footer_desc: "Trust and quality in the world of motorcycles. Contact or visit us.",
        footer_address: "6 October St, next to Al-Baqi Mosque",
        footer_copy: "All rights reserved © 2026 Auto Dersh Motorcycles",
        btn_wa: "Ask on WhatsApp",
        price_contact: "Price: Contact us"
    }
};

// بيانات الموتسيكلات
const bikesData = [
    {
        name_ar: "دايون 40 (Dayun 40)",
        name_en: "Dayun 40",
        category: "dayun",
        brand_ar: "دايون",
        brand_en: "Dayun",
        specs_ar: "200 سي سي • باكم خلفي وأمامي",
        specs_en: "200cc • Front & Rear Disc Brakes"
    },
    {
        name_ar: "دايون 6 (Dayun 6)",
        name_en: "Dayun 6",
        category: "dayun",
        brand_ar: "دايون",
        brand_en: "Dayun",
        specs_ar: "200 سي سي • عداد ديجيتال",
        specs_en: "200cc • Digital Dashboard"
    },
    {
        name_ar: "هوجان 3 (Hogan 3)",
        name_en: "Hogan 3",
        category: "hogan",
        brand_ar: "هوجان",
        brand_en: "Hogan",
        specs_ar: "150 سي سي • اقتصادي واعتمادي",
        specs_en: "150cc • Economic & Reliable"
    },
    {
        name_ar: "هوجان F250",
        name_en: "Hogan F250",
        category: "hogan",
        brand_ar: "هوجان",
        brand_en: "Hogan",
        specs_ar: "250 سي سي • تبريد زيت • 2 شكمان",
        specs_en: "250cc • Oil Cooled • Dual Exhaust"
    },
    {
        name_ar: "بينيلي VLR 150",
        name_en: "Benelli VLR 150",
        category: "benelli",
        brand_ar: "بينيلي",
        brand_en: "Benelli",
        specs_ar: "150 سي سي • تبريد هواء • تصميم شبابي",
        specs_en: "150cc • Air Cooled • Sporty Design"
    },
    {
        name_ar: "بينيلي TNT 150i",
        name_en: "Benelli TNT 150i",
        category: "benelli",
        brand_ar: "بينيلي",
        brand_en: "Benelli",
        specs_ar: "150 سي سي • إنجكشن • ثبات عالي",
        specs_en: "150cc • Fuel Injection • High Stability"
    },
    {
        name_ar: "حلاوة إكسبريس",
        name_en: "Halawa Express",
        category: "halawa",
        brand_ar: "حلاوة",
        brand_en: "Halawa",
        specs_ar: "200 سي سي • عملي جداً للشغل",
        specs_en: "200cc • Heavy Duty & Practical"
    },
    {
        name_ar: "كي واي RKX",
        name_en: "Keeway RKX",
        category: "keeway",
        brand_ar: "كي واي",
        brand_en: "Keeway",
        specs_ar: "150 سي سي • فرامل باكم",
        specs_en: "150cc • Disc Brakes"
    },
    {
        name_ar: "اس واي ام SR (SYM SR)",
        name_en: "SYM SR",
        category: "sym",
        brand_ar: "اس واي ام",
        brand_en: "SYM",
        specs_ar: "150 سي سي • سكوتر أوتوماتيك",
        specs_en: "150cc • Automatic Scooter"
    }
];

const bikesGrid = document.getElementById("bikesGrid");
const filterButtons = document.querySelectorAll(".filter-btn");
const themeToggle = document.getElementById("themeToggle");
const langToggle = document.getElementById("langToggle");

// دالة عرض الموتسيكلات
function displayBikes(category) {
    bikesGrid.innerHTML = "";
    const filteredBikes = category === "all"
        ? bikesData
        : bikesData.filter(bike => bike.category === category);

    filteredBikes.forEach(bike => {
        const name = currentLang === "ar" ? bike.name_ar : bike.name_en;
        const brand = currentLang === "ar" ? bike.brand_ar : bike.brand_en;
        const specs = currentLang === "ar" ? bike.specs_ar : bike.specs_en;
        const priceText = translations[currentLang].price_contact;
        const waText = translations[currentLang].btn_wa;

        const message = currentLang === "ar"
            ? `السلام عليكم، كنت عاوز أستفسر عن سعر وتوافر موتسيكل ${name} في معرض Auto Dersh.`
            : `Hello, I would like to ask about the price and availability of ${name} at Auto Dersh.`;

        const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

        const card = document.createElement("div");
        card.className = "bike-card";
        card.innerHTML = `
            <div class="bike-img">
                <span class="bike-badge">${brand}</span>
                <i class="fas fa-motorcycle"></i>
            </div>
            <div class="bike-info">
                <h3 class="bike-title">${name}</h3>
                <p class="bike-specs">${specs}</p>
                <div class="bike-price">${priceText}</div>
                <a href="${whatsappLink}" target="_blank" class="btn-whatsapp">
                    <i class="fab fa-whatsapp"></i> ${waText}
                </a>
            </div>
        `;
        bikesGrid.appendChild(card);
    });
}

// تبديل اللغة (AR / EN)
function setLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    langToggle.textContent = lang === "ar" ? "EN" : "AR";

    document.querySelectorAll("[data-i18n]").forEach(el => {
        const key = el.getAttribute("data-i18n");
        if (translations[lang][key]) {
            el.innerHTML = translations[lang][key];
        }
    });

    displayBikes(currentCategory);
}

langToggle.addEventListener("click", () => {
    setLanguage(currentLang === "ar" ? "en" : "ar");
});

// تبديل الدارك واللايت مود
themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    const isDark = document.body.classList.contains("dark-mode");
    themeToggle.innerHTML = isDark ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
    localStorage.setItem("theme", isDark ? "dark" : "light");
});

// حفظ اختيار الدارك مود
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
    themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
}

// تشغيل الفلاتر
filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        filterButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");
        currentCategory = button.getAttribute("data-category");
        displayBikes(currentCategory);
    });
});

// العرض الأولي
displayBikes("all");
