// بيانات الجولات السياحية
const toursData = [
    { id: 1, name: "رحلة تاريخية", desc: "قلعة صلاح الدين، المتاحف، المناطق الأثرية", icon: "🏛️", color: "#8B4513" },
    { id: 2, name: "رحلة دينية", desc: "مساجد تاريخية، كنائس، أضرحة الأنبياء", icon: "🕌", color: "#2E7D32" },
    { id: 3, name: "رحلة ترفيهية", desc: "مدن ملاهي، شواطئ، حدائق حيوان", icon: "🎢", color: "#1976D2" },
    { id: 4, name: "رحلة تسوق", desc: "أسواق تقليدية، مولات حديثة، مجوهرات", icon: "🛍️", color: "#C2185B" }
];

// عرض الجولات
function displayTours() {
    const container = document.getElementById('toursContainer');
    container.innerHTML = '';
    toursData.forEach(tour => {
        const card = document.createElement('div');
        card.className = 'tour-card';
        card.style.borderTop = `5px solid ${tour.color}`;
        card.innerHTML = `
            <div style="font-size: 60px; padding-top: 20px;">${tour.icon}</div>
            <h3>${tour.name}</h3>
            <p>${tour.desc}</p>
            <button onclick="openBookingModal('${tour.name}')">احجز الآن</button>
        `;
        container.appendChild(card);
    });
}

// فتح نافذة الحجز
function openBookingModal(tourName) {
    const modal = document.getElementById('bookingModal');
    const tourTypeSelect = document.getElementById('tourType');
    tourTypeSelect.value = tourName;
    modal.style.display = 'flex';
}

// إغلاق المودال
document.querySelector('.close').onclick = function() {
    document.getElementById('bookingModal').style.display = 'none';
}

window.onclick = function(event) {
    const modal = document.getElementById('bookingModal');
    if (event.target == modal) {
        modal.style.display = 'none';
    }
}

// معالجة الحجز
document.getElementById('bookingForm').onsubmit = function(e) {
    e.preventDefault();
    const tourType = document.getElementById('tourType').value;
    const tourDate = document.getElementById('tourDate').value;
    const peopleCount = document.getElementById('peopleCount').value;
    
    const messageBox = document.getElementById('bookingMessage');
    messageBox.innerHTML = `<p style="color: green;">✅ تم حجز رحلة ${tourType} بتاريخ ${tourDate} لعدد ${peopleCount} أشخاص. سيتم إرسال التفاصيل إلى بريدك الإلكتروني قريباً.</p>`;
    messageBox.style.color = "green";
    
    // مسح الحقول
    document.getElementById('tourDate').value = '';
    document.getElementById('peopleCount').value = '1';
    
    // إغلاق المودال بعد 3 ثواني
    setTimeout(() => {
        document.getElementById('bookingModal').style.display = 'none';
        messageBox.innerHTML = '';
    }, 3000);
}

// زر الحجز السريع
document.getElementById('bookNowBtn').onclick = function() {
    document.getElementById('bookingModal').style.display = 'flex';
}

// دعم اللغات (محاكاة)
document.getElementById('languageSelect').onchange = function() {
    const lang = this.value;
    if (lang === 'en') {
        alert("Language changed to English (demo version)");
    } else if (lang === 'fr') {
        alert("Langue changée en français (version démo)");
    } else {
        alert("تم تغيير اللغة إلى العربية");
    }
}

// تشغيل عرض الجولات عند تحميل الصفحة
displayTours();

// تأثيرات إضافية: رسالة ترحيب
window.onload = function() {
    console.log("🚗 مرحباً بك في مشروع رحلات السياحة الذكية بالسيارات المبرمجة!");
}