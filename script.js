const toggle = document.getElementById("language-toggle");
const year = document.getElementById("year");
year.textContent = new Date().getFullYear();
let language = "en";
function setLanguage(next) {
  language = next;
  document.documentElement.lang = next;
  document.documentElement.dir = next === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-en][data-ar]").forEach((el) => {
    el.innerHTML = el.dataset[next];
  });
  toggle.textContent = next === "en" ? "العربية" : "English";
  toggle.setAttribute("aria-label", next === "en" ? "Switch to Arabic" : "Switch to English");
}
toggle.addEventListener("click", () => setLanguage(language === "en" ? "ar" : "en"));
