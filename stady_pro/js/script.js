// --- 1. وظيفة التنقل بين الأقسام (Section Switching) ---
function showSection(sectionId) {
    // إخفاء جميع الأقسام
    const sections = document.querySelectorAll('.content-section');
    sections.forEach(sec => {
        sec.style.display = 'none';
    });

    // إظهار القسم المطلوب
    const activeSection = document.getElementById(sectionId);
    if (activeSection) {
        activeSection.style.display = 'block';
    }

    // تحديث شكل الأزرار في القائمة الجانبية
    const buttons = document.querySelectorAll('.nav-links button');
    buttons.forEach(btn => {
        btn.classList.remove('active');
        // إذا كان نص الزر أو الوظيفة مرتبطة بالقسم، نجعله نشطاً
        if (btn.getAttribute('onclick').includes(sectionId)) {
            btn.classList.add('active');
        }
    });
}

// --- 2. تحديث الوقت الرقمي تلقائياً ---
function updateTime() {
    const timeDisplay = document.getElementById('current-time');
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    
    timeDisplay.textContent = `${hours}:${minutes}:${seconds}`;
}

// تحديث الساعة كل ثانية
setInterval(updateTime, 1000);
updateTime(); // تشغيل فوري عند التحميل

// --- 3. نظام فتح ملفات الـ PDF ---
function loadPDF(pdfPath) {
    const viewer = document.getElementById('pdf-viewer');
    viewer.src = pdfPath;
    
    // تنبيه بسيط في الكونسول (لأجواء الهكر)
    console.log(`[SYSTEM]: Loading resource from ${pdfPath}... DONE.`);
}

// --- 4. رسالة ترحيبية في الكونسول (اختياري) ---
console.log("%c[ ACCESS GRANTED ]", "color: #00ff41; font-weight: bold; font-size: 20px;");
console.log("Welcome to your Academic Command Center, Student 2008.");