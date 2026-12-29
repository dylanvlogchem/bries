const knop = document.getElementById("draaiknop");
const standTekst = document.getElementById("stand");
const pagina = document.documentElement;

// De temperatuur is een getal van 0 (koel) tot 100 (warm).
// De bezoeker ziet dat getal nooit, alleen de stand in woorden.
let temperatuur = 0;

const MAX_HOEK = 135; // de knop draait van -135 tot +135 graden
const KOEL = [191, 223, 234]; // #BFDFEA
const NEUTRAAL = [230, 227, 238]; // #E6E3EE
const WARM = [255, 185, 138]; // #FFB98A

function meng(van, naar, deel) {
  const kleur = van.map((v, i) => Math.round(v + (naar[i] - v) * deel));
  return `rgb(${kleur.join(", ")})`;
}

function bepaalKleur(t) {
  return t <= 50
    ? meng(KOEL, NEUTRAAL, t / 50)
    : meng(NEUTRAAL, WARM, (t - 50) / 50);
}

function bepaalStand(t) {
  if (t < 34) return "Koel";
  if (t < 67) return "Neutraal";
  return "Warm";
}

// Alles wat verandert, loopt via deze ene functie.
function zetTemperatuur(nieuw) {
  temperatuur = Math.min(100, Math.max(0, nieuw));
  const stand = bepaalStand(temperatuur);

  pagina.style.setProperty("--achtergrond", bepaalKleur(temperatuur));
  pagina.style.setProperty("--breedte", `${50 + temperatuur}%`);
  pagina.style.setProperty("--hoek", `${(temperatuur / 100) * 2 * MAX_HOEK - MAX_HOEK}deg`);

  standTekst.textContent = stand;
  knop.setAttribute("aria-valuenow", Math.round(temperatuur));
  knop.setAttribute("aria-valuetext", stand);

  // Onthoud de kleur en letterbreedte in dit tabblad, zodat de
  // bestelpagina dezelfde temperatuur heeft. Er gaat niets naar buiten.
  try {
    sessionStorage.setItem("achtergrond", bepaalKleur(temperatuur));
    sessionStorage.setItem("breedte", `${50 + temperatuur}%`);
  } catch {
    // Opslag kan geblokkeerd zijn; dan is de bestelpagina gewoon koel.
  }
}

// --- Muis en touch: "pointer events" werken voor allebei ---

let vingerId = null;
let vorigeHoek = null;

// Hoek van de vinger ten opzichte van het midden van de knop.
// Vlak bij het midden is die hoek onbetrouwbaar; dan geven we null terug.
function hoekVanVinger(event) {
  const vak = knop.getBoundingClientRect();
  const x = event.clientX - (vak.left + vak.width / 2);
  const y = event.clientY - (vak.top + vak.height / 2);
  if (Math.hypot(x, y) < knop.offsetWidth * 0.08) return null;
  return (Math.atan2(y, x) * 180) / Math.PI;
}

knop.addEventListener("pointerdown", (event) => {
  if (vingerId !== null || event.button !== 0) return;
  vingerId = event.pointerId;
  vorigeHoek = hoekVanVinger(event);
  knop.setPointerCapture(vingerId); // blijf volgen, ook buiten de knop
  knop.classList.add("sleept");
});

knop.addEventListener("pointermove", (event) => {
  if (event.pointerId !== vingerId) return;
  const hoek = hoekVanVinger(event);
  if (hoek !== null && vorigeHoek !== null) {
    let verschil = hoek - vorigeHoek;
    // Van 179 naar -179 graden is een stapje van 2, geen bijna hele ronde.
    if (verschil > 180) verschil -= 360;
    if (verschil < -180) verschil += 360;
    zetTemperatuur(temperatuur + (verschil / (2 * MAX_HOEK)) * 100);
  }
  vorigeHoek = hoek;
});

// Vuurt altijd als het slepen stopt, ook als het wordt afgebroken.
knop.addEventListener("lostpointercapture", (event) => {
  if (event.pointerId !== vingerId) return;
  vingerId = null;
  knop.classList.remove("sleept");
});

// --- Toetsenbord ---

knop.addEventListener("keydown", (event) => {
  if (event.ctrlKey || event.metaKey || event.altKey) return;
  const acties = {
    ArrowLeft: temperatuur - 5,
    ArrowDown: temperatuur - 5,
    ArrowRight: temperatuur + 5,
    ArrowUp: temperatuur + 5,
    PageDown: temperatuur - 20,
    PageUp: temperatuur + 20,
    Home: 0,
    End: 100,
  };
  if (!(event.key in acties)) return;
  event.preventDefault(); // voorkom dat de pagina scrollt
  zetTemperatuur(acties[event.key]);
});

// --- De knop "Draai zelf" ---

// Breng de draaiknop in beeld en zet de focus erop,
// zodat de pijltjestoetsen meteen werken.
document.getElementById("draai-zelf").addEventListener("click", (event) => {
  event.preventDefault();
  knop.parentElement.scrollIntoView({ block: "center" });
  knop.focus({ preventScroll: true });
  knop.classList.add("aangewezen"); // toont de rand, ook na een muisklik
});

for (const moment of ["blur", "pointerdown"]) {
  knop.addEventListener(moment, () => knop.classList.remove("aangewezen"));
}

zetTemperatuur(0);
