// تفعيل وإلغاء الوضع الليلي
function toggleDarkMode() {
    document.body.classList.toggle("dark-mode");

    // حفظ الاختيار
    if (document.body.classList.contains("dark-mode")) {
        localStorage.setItem("theme", "dark");
    } else {
        localStorage.setItem("theme", "light");
    }
}

// تطبيق الوضع المحفوظ
window.onload = function () {
    if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("dark-mode");
    }
};