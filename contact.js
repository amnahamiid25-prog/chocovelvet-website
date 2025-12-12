// نسخ رقم الهاتف
function copyPhone() {
    const phone = "+218 9xx xxx xxx";
    navigator.clipboard.writeText(phone);
    alert("تم نسخ رقم الهاتف ✔️");
}

// نسخ البريد الإلكتروني
function copyEmail(){ 
    navigator.clipboard.writeText("info@chocovelvet.com"); 
    alert("تم نسخ البريد الإلكتروني ✔️"); 
}


// ----------- وضع ليلي -----------

window.onload = function () {
    const btn = document.getElementById("darkModeBtn");

    btn.addEventListener("click", () => {
        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {
            btn.textContent = "🌙  ";
        }
    });
};