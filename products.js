// تكبير الصور عند تمرير الماوس
const images = document.querySelectorAll(".product-img");

images.forEach(img => {
    img.addEventListener("mouseenter", () => {
        img.style.transform = "scale(1.1)";
        img.style.transition = "0.3s";
    });

    img.addEventListener("mouseleave", () => {
        img.style.transform = "scale(1)";
    });
});
// ننتظر الصفحة تحمل بالكامل
window.onload = function () {

    // زر الوضع الليلي
    const darkBtn = document.getElementById("darkModeBtn");

    darkBtn.addEventListener("click", () => {
        document.body.classList.toggle("dark-mode");

        // تغيير نص الزر
        if (document.body.classList.contains("dark-mode")) {
            darkBtn.textContent = "🌙  ";
        }
    });

    // تكبير الصور
    const images = document.querySelectorAll(".product-img");

    images.forEach(img => {
        img.addEventListener("mouseenter", () => {
            img.style.transform = "scale(1.1)";
            img.style.transition = "0.3s";
        });

        img.addEventListener("mouseleave", () => {
            img.style.transform = "scale(1)";
        });
    });
};
