// Neem de temperatuur over die op de voorpagina is gekozen.
try {
  for (const naam of ["achtergrond", "breedte"]) {
    const waarde = sessionStorage.getItem(naam);
    if (waarde) document.documentElement.style.setProperty(`--${naam}`, waarde);
  }
} catch {
  // Opslag geblokkeerd: de pagina blijft koel.
}

// --- Aantal kiezen, van 1 tot en met 5 ---

const MAX_AANTAL = 5;
const aantalTekst = document.getElementById("aantal");
const minder = document.getElementById("minder");
const meer = document.getElementById("meer");
let aantal = 1;

function zetAantal(nieuw) {
  aantal = Math.min(MAX_AANTAL, Math.max(1, nieuw));
  aantalTekst.textContent = aantal;
  // aria-disabled in plaats van disabled: zo raakt het toetsenbord de focus niet kwijt
  minder.setAttribute("aria-disabled", aantal === 1);
  meer.setAttribute("aria-disabled", aantal === MAX_AANTAL);
}

minder.addEventListener("click", () => zetAantal(aantal - 1));
meer.addEventListener("click", () => zetAantal(aantal + 1));
zetAantal(1);

// --- Bestellen: laat alleen een melding zien, er wordt niets verstuurd ---

document.getElementById("bestel").addEventListener("click", () => {
  document.getElementById("melding").textContent =
    "Leuk dat je Bries wilt! Het product bestaat niet echt, dit is een oefenproject.";
});
