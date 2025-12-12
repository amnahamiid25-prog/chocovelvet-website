// حساب السعر تلقائياً (بدون unitPrice)
const quantity = document.getElementById("quantity");
const totalBox = document.getElementById("totalBox");

function updateTotal() {
    const q = Number(quantity.value);
    const unit = 5; // سعر افتراضي لو تبيه

    if (q > 0) {
        totalBox.textContent = "إجمالي السعر: " + (q * unit) + " د.ل";
    } else {
        totalBox.textContent = "";
    }
}

quantity.addEventListener("input", updateTotal);


// -----------------------
// تفعيل الوضع الليلي
// -----------------------
window.onload = function () {
    const btn = document.getElementById("darkModeBtn");

    btn.addEventListener("click", () => {
        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {
            btn.textContent = "🌙  ";
        }
    });
};