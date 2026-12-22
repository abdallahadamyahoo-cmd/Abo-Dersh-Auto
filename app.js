// رقم الواتساب الخاص بالمعرض (غيره برقمك بصيغة 201xxxxxxxxx)
const whatsappNumber = "201000000000";

// بيانات الموتسيكلات (تقدر تزود أو تعدل الأسعار والصور براحتك)
const bikesData = [
    {
        name: "دايون 40 (Dayun 40)",
        category: "dayun",
        brandLabel: "دايون",
        specs: "200 سي سي • باكم خلفي وأمامي",
        price: "السعر: تواصل معنا"
    },
    {
        name: "دايون 6 (Dayun 6)",
        category: "dayun",
        brandLabel: "دايون",
        specs: "200 سي سي • عداد ديجيتال",
        price: "السعر: تواصل معنا"
    },
    {
        name: "هوجان 3 (Hogan 3)",
        category: "hogan",
        brandLabel: "هوجان",
        specs: "150 سي سي • اقتصادي واعتمادي",
        price: "السعر: تواصل معنا"
    },
    {
        name: "هوجان F250",
        category: "hogan",
        brandLabel: "هوجان",
        specs: "250 سي سي • تبريد زيت • 2 شكمان",
        price: "السعر: تواصل معنا"
    },
    {
        name: "بينيلي VLR 150",
        category: "benelli",
        brandLabel: "بينيلي",
        specs: "150 سي سي • تبريد هواء • تصميم شبابي",
        price: "السعر: تواصل معنا"
    },
    {
        name: "بينيلي TNT 150i",
        category: "benelli",
        brandLabel: "بينيلي",
        specs: "150 سي سي • إنجكشن • ثبات عالي",
        price: "السعر: تواصل معنا"
    },
    {
        name: "حلاوة إكسبريس",
        category: "halawa",
        brandLabel: "حلاوة",
        specs: "200 سي سي • عملي جداً للشغل",
        price: "السعر: تواصل معنا"
    },
    {
        name: "كي واي RKX",
        category: "keeway",
        brandLabel: "كي واي",
        specs: "150 سي سي • فرامل باكم",
        price: "السعر: تواصل معنا"
    },
    {
        name: "اس واي ام SR (SYM SR)",
        category: "sym",
        brandLabel: "اس واي ام",
        specs: "150 سي سي • سكوتر أوتوماتيك",
        price: "السعر: تواصل معنا"
    }
];

const bikesGrid = document.getElementById("bikesGrid");
const filterButtons = document.querySelectorAll(".filter-btn");

// دالة عرض الموتسيكلات
function displayBikes(category) {
    bikesGrid.innerHTML = "";

    const filteredBikes = category === "all" 
        ? bikesData 
        : bikesData.filter(bike => bike.category === category);

    filteredBikes.forEach(bike => {
        const message = encodeURIComponent(`السلام عليكم، كنت عاوز أستفسر عن سعر وتوافر موتسيكل ${bike.name} في معرض أبو درش.`);
        const whatsappLink = `https://wa.me/${whatsappNumber}?text=${message}`;

        const card = document.createElement("div");
        card.className = "bike-card";
        card.innerHTML = `
            <div class="bike-img">
                <span class="bike-badge">${bike.brandLabel}</span>
                <i class="fas fa-motorcycle"></i>
            </div>
            <div class="bike-info">
                <h3 class="bike-title">${bike.name}</h3>
                <p class="bike-specs">${bike.specs}</p>
                <div class="bike-price">${bike.price}</div>
                <a href="${whatsappLink}" target="_blank" class="btn-whatsapp">
                    <i class="fab fa-whatsapp"></i> اسأل على الواتساب
                </a>
            </div>
        `;
        bikesGrid.appendChild(card);
    });
}

// تشغيل الفلاتر
filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        filterButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");
        const selectedCategory = button.getAttribute("data-category");
        displayBikes(selectedCategory);
    });
});

// عرض الكل أول ما الموقع يفتح
displayBikes("all");
