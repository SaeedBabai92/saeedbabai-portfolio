const english = new URLSearchParams(location.search).get("lang") === "en";
const language = document.querySelector("#language");
const locale = english ? "en-IE" : "fi-FI";
const text = (fi, en) => english ? en : fi;

if (english) {
  document.documentElement.lang = "en";
  for (const element of document.querySelectorAll("[data-en]")) {
    element.textContent = element.dataset.en;
  }
  language.textContent = "FI";
  language.href = "?lang=fi";
  language.lang = "fi";
  language.hreflang = "fi";
  language.setAttribute("aria-label", "Suomi");
}

// These examples use fixed test data. They don't call the apps or store personal data.
const euros = cents => (cents / 100).toLocaleString(locale, {
  style: "currency", currency: "EUR"
});

const receipt = document.querySelector("#receipt");
// Use cents so that the two-cent limit also works at the boundary.
const itemTotal = 129 + 420 - 100;
let printed = itemTotal;

receipt.onclick = () => {
  printed = printed === itemTotal ? 452 : itemTotal;
  const mismatch = Math.abs(printed - itemTotal) > 2;
  document.querySelector("#total").textContent = euros(printed);
  document.querySelector("#result").textContent = mismatch
    ? text("Tarkista 3 sentin ero", "Check the 3-cent difference")
    : text("Summa täsmää", "Total matches");
  receipt.textContent = mismatch
    ? text("Palauta loppusumma", "Reset total")
    : text("Vaihda loppusummaa", "Change the total");
};

const payment = document.querySelector("#payment");
let cash = false;

payment.onclick = () => {
  cash = !cash;
  const rate = cash ? 25000 : 27770;
  const method = cash ? text("Käteinen", "Cash") : text("Kortti", "Card");
  const formatted = rate.toLocaleString(locale);
  document.querySelector("#cost").textContent = euros(Math.round(60000 * 100 / rate));
  document.querySelector("#rate").textContent = method + " · " + formatted + text(" VND / €", " VND per euro");
  payment.textContent = cash
    ? text("Vaihda korttiin", "Switch to card")
    : text("Vaihda käteiseen", "Switch to cash");
};

const serving = document.querySelector("#serving");
let grams = 150;

serving.onclick = () => {
  grams = grams === 150 ? 200 : 150;
  const next = grams === 150 ? 200 : 150;
  document.querySelector(".ring").style.setProperty("--portion", grams / 200 * 100 + "%");
  document.querySelector("#grams").textContent = grams + " g";
  document.querySelector("#calories").textContent =
    grams * 120 / 100 + " kcal · " + grams * 20 / 100 + text(" g proteiinia", " g protein");
  serving.textContent = text("Kokeile ", "Try ") + next + " g";
};

if (english) {
  document.querySelector("#cost").textContent = euros(216);
  document.querySelector("#total").textContent = euros(itemTotal);
}
for (const element of document.querySelectorAll("#language, .hint, .preview button")) {
  element.hidden = false;
}
