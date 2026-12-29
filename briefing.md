# Briefing: website Bries

## Doel
Oefenproject van Dylan om zelf een echte website te bouwen en live te zetten.
Eén pagina voor een fictief product. Een bezoeker snapt binnen tien seconden wat Bries doet, vertrouwt de maker en klikt op de knop.

**Product:** Bries is een kussen voor je koptelefoon met een draaiknop voor de temperatuur. Koelen is de hoofdbelofte, verwarmen is de bonus voor de winter.

## Werkafspraken
- Lees deze briefing en maak eerst een plan. Bouw pas na akkoord van Dylan.
- Leg keuzes en moeilijke termen kort uit in het Nederlands. Dylan wil ervan leren.
- Gebruik gewone HTML, CSS en JavaScript. Geen framework, geen database.
- Bouw en test eerst de draaiknop, daarna de rest van de pagina.
- Maak na elke werkende stap een Git-commit.

## Teksten

### 1. Intro
- Productnaam, heel groot: **Bries**
- Kop: Hou je muziek op. Kies je temperatuur.
- Tekst: Bries is een slim kussen voor je koptelefoon. Draai aan de knop en je oren blijven fris, hoelang je ook luistert.
- Knop: Draai zelf (brengt de bezoeker naar de draaiknop en zet de focus erop)

### 2. Waarom kopen
- **Eén knop.** Draai naar links voor koeler, naar rechts voor warmer.
- **Fris bij lange sessies.** Bries voert warmte af terwijl jij doorluistert.
- **Warm in de winter.** Voor koude ochtenden op de fiets of het perron.
- **Houd je eigen koptelefoon.** Je vervangt alleen de kussens.

### 3. Is dat veilig en stil?
Bries is ontworpen met een begrensde temperatuur, zodat het nooit te heet of te koud wordt. En met een stille stand voor rustige muziek.

### 4. De maker
Ik ben Dylan. Ik zit uren per dag met een koptelefoon op en was het zat om hem af te zetten vanwege warme oren. Dus bedacht ik Bries.

### 5. Afsluiter
- Kop: Klaar voor frisse oren?
- Knop: Ik wil Bries
- Melding na klikken: Leuk dat je Bries wilt! Het product bestaat niet echt, dit is een oefenproject.
- Onderaan, altijd zichtbaar: Bries is een fictief product, gemaakt als oefenproject.

## Ontwerp

### Kernidee
De pagina is de temperatuur. Draait de bezoeker aan de knop, dan verandert de achtergrond van de hele pagina mee. Het woord "Bries" wordt smal bij kou en breed bij warmte. De knop krijgt alle aandacht, de rest blijft rustig.

### Kleuren
| Rol | Kleur |
|---|---|
| Achtergrond koel (startstand) | #BFDFEA |
| Achtergrond neutraal | #E6E3EE |
| Achtergrond warm | #FFB98A |
| Tekst | #1D2745 |
| Draaiknop | #FAFBFC |
| Streepje op de draaiknop | #E5402B |

De achtergrond is steeds één egale kleur die tussen deze drie overgaat. Geen kleurverloop.

### Lettertypes (Google Fonts)
- **Anybody**, variabel met breedte-as: "Bries" en koppen. Alleen het woord "Bries" verandert van breedte.
- **Instrument Sans**: gewone tekst.

### Indeling
- Links uitgelijnd, één kolom met onderdelen onder elkaar.
- Intro op desktop: tekst links, grote draaiknop rechts. Op mobiel: draaiknop onder de tekst.
- Geen losse kaartjes, schaduwblokken, genummerde kopjes of labels in hoofdletters.
- Geen andere animaties dan de reactie op de draaiknop.

## Eisen aan de draaiknop
- Werkt met muis, touch en toetsenbord (pijltjestoetsen).
- Bruikbaar met een schermlezer (role="slider" met een duidelijke naam en waarde).
- Toont de stand in woorden: Koel, Neutraal of Warm. Geen graden.
- Het verbreden van "Bries" laat de rest van de pagina niet verspringen.
- Respecteert de instelling "minder beweging" van de bezoeker.

## Niet doen
- Geen verzonnen reviews, keurmerken, klantlogo's of verkoopcijfers.
- Geen formulier, e-mailadressen of tracking.
- Geen prijs of echte bestelmogelijkheid.

## Klaar als
- [ ] De draaiknop werkt met muis, touch en toetsenbord
- [ ] De pagina goed leesbaar is op telefoon en laptop
- [ ] Alle teksten uit deze briefing erop staan
- [ ] Er maximaal twee verbeterrondes zijn gedaan
- [ ] De site live staat via GitHub en één hostingpartij
