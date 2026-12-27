const buttons = document.querySelectorAll(".lang button");

function setLanguage(lang) {
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const text = translations[lang][el.dataset.i18n];
    if (text) el.innerHTML = text;
  });

  document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
  buttons.forEach((b) => b.classList.toggle("active", b.dataset.lang === lang));
  localStorage.setItem("lang", lang);
}

buttons.forEach((b) =>
  b.addEventListener("click", () => setLanguage(b.dataset.lang)),
);

setLanguage(localStorage.getItem("lang") || "pt");
