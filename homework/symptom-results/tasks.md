# Užduotys — rezultatų maketo modalas simptomų įvedimo prototipe

Šios užduotys seka `intent.md` ir `specification.md`. Įgyvendinant taikytas `test-driven-development` skill: pirmiausia parašyti ir paleisti nesėkmingą testą, tada įgyvendinti, po to patvirtinti sėkmę.

## T1. Sąveikos testų paruošimas ir RED patikra — atlikta
- [x] Patikrintas esamas Node.js testavimo būdas; naudotas integruotas `node:test`, be priklausomybių.
- [x] Parašyti testai modalui atidaryti, uždaryti, Escape klavišui ir fokusavimo elgsenai.
- [x] Testas paleistas prieš produkcinį valdiklį; jis nepraėjo numatytai priežasčiai — trūko `demo-modal.mjs` (`ERR_MODULE_NOT_FOUND`).
- **Rezultatas:** RED gedimas buvo dėl trūkstamos funkcijos, ne dėl testų sintaksės.

## T2. Statinis, neutralus modalas — atlikta
- [x] Esamame `homework/symptom-intake/index.html` pridėtas atskiras mygtukas „Peržiūrėti demonstracinį maketą“.
- [x] Pridėtas modalas su antrašte, saugos paaiškinimu ir neutraliais vietaženkliais.
- [x] Modalas atskiras nuo simptomų formos; įvesties reikšmė jam neperduodama.
- **Rezultatas:** HTML turinio testai patikrina neutralumą, semantinį ryšį ir saugos tekstą.

## T3. Prieinama atidarymo ir uždarymo elgsena — atlikta pagal automatinius testus
- [x] Mygtukas atidaro dialogą; „Uždaryti“ ir Escape uždaro modalą.
- [x] Dialogo pavadinimas bei aprašas susieti per `aria-labelledby` ir `aria-describedby`; natyvus modalinis `<dialog>` užblokuoja fono sąveiką.
- [x] Atidarius fokusas perkeliamas į uždarymo mygtuką, uždarius grąžinamas atidarymo mygtukui.
- [x] Node testais patikrinta pagrindinė sąveika ir įvesties nepriklausomumas; visi 9 testai žali.
- **Ribotumas:** tikras klaviatūros / naršyklės elgesys nepatikrintas, nes Browser Automation Chromium nepasileido.

## T4. Regresija, privatumas ir vizualinė patikra — dalinai atlikta
- [x] Paleistas visas esamas ir naujas Node.js testų rinkinys: 9/9 sėkmingi.
- [x] Patikrinta, kad nėra tinklo ar browser storage API modalo valdiklyje; esamas `validation.mjs` turinys nepakeistas.
- [x] Patikrinta JS sintaksė ir HTML modalo ID unikalumas.
- [ ] Rankiniu būdu patikrinti klaviatūros sąveiką ir siaurą bei platų lango plotį.
- [ ] Padaryti tikrą sėkmingo testo ekrano nuotrauką.
- **Blokatorius:** Chromium aplinkoje trūksta `libnspr4.so` ir kitų sisteminių bibliotekų, kitos naršyklės nėra. Aplinkos paketai nebuvo keičiami.
- **Įrodymas:** tikras testų tekstinis išrašas ir TDD RED/GREEN pastaba išsaugoti `test-results.txt`; tai nėra screenshot.

## T5. Kodo peržiūra ir atsiskaitymo įrašai — dalinai atlikta
- [x] Nepriklausoma kodo peržiūra atlikta atskirame kontekste; nerasta saugos ar logikos blokatorių.
- [x] Peržiūros išvados ir ribotumai išsaugoti `code-review.md`.
- [x] Parengti atsiskaitymo lentelę: etapas | naudotas skill | kas išsaugota | kaip sekėsi (`report.md`).
- [x] Parašyti trumpą refleksiją apie tai, kas pavyko, kas nepavyko ir kaip ciklą pritaikiau Medarnės produktui (`report.md`).
- **Priėmimas:** ataskaitoje nurodyti tik realiai atlikti veiksmai ir patikrinimai.

## Proceso pastaba
`/to-tickets` skill / komanda bibliotekoje nerasta; užduotys parengtos rankiniu būdu. `/implement` komandos skill nėra; kodas įgyvendintas rankiniu būdu, taikant turimą `test-driven-development` skill. `/code-review` komandos skill nėra; review atliktas nepriklausomai. Testų ekrano nuotrauka ir tikro naršyklės bandymo rezultatai lieka nebaigti dėl trūkstamų Chromium bibliotekų.
