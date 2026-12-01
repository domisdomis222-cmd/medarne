# DI talentų programos namų darbai — Medarnės agentinės inžinerijos ciklas

## Pasirinkta funkcija
Esamame simptomų įvedimo prototipe pridėtas atskiru mygtuku atidaromas rezultatų ekrano maketo modalas. Modalas naudoja tik neutralius vietaženklius, nesusijęs su įvestais simptomais ir neteikia medicininio vertinimo.

## Etapų suvestinė

| Etapas | Naudotas skill | Kas išsaugota | Kaip sekėsi |
|---|---|---|---|
| Planavimas (`/grill-me`) | `/grill-me` skill nerastas; etapas atliktas pokalbiu | `intent.md` | Aiškiai apibrėžta saugi apimtis; planas patikslintas kūrėjui patvirtinus modalo integraciją į esamą prototipą. Komandos naudojimas neapsimestas. |
| Specifikacija (`/to-spec`) | `/to-spec` skill nerastas; specifikacija parengta rankiniu būdu | `specification.md` | Apibrėžta atidarymo / uždarymo eiga, neutralūs vietaženkliai, prieinamumas ir priėmimo kriterijai. |
| Užduotys (`/to-tickets`) | `/to-tickets` skill nerastas; užduotys parengtos rankiniu būdu | `tasks.md` | Darbas suskaidytas į TDD, įgyvendinimo, patikrų ir atsiskaitymo užduotis; būsenos atnaujintos pagal realius rezultatus. |
| Kodas ir testai (`/implement` + `/tdd`) | `test-driven-development` skill; `/implement` komandos skill nerastas | `homework/symptom-intake/index.html`, `style.css`, `app.mjs`, `demo-modal.mjs`, `demo-modal.test.mjs`, `demo-modal-markup.test.mjs`; `test-results.txt` | TDD RED patikra nepavyko dėl laukto trūkstamo modulio; po įgyvendinimo GREEN: 9/9 testų praėjo. Browser Automation nepasileido dėl trūkstamų Chromium sisteminių bibliotekų, todėl vizualinė patikra ir screenshot nebaigti. |
| Peržiūra (`/code-review`) | Nepriklausomas peržiūrėtojas; `requesting-code-review` metodika naudota kiek įmanoma be Git diff. `/code-review` komandos skill nerastas | `code-review.md` | Nepriklausomas peržiūrėtojas nerado saugos ar logikos blokatorių. Rekomendavo tikrą naršyklės integracinį testą. Peržiūra remiasi failų turiniu, nes projektas nėra Git repozitorija. |

## Testų ir patikrų rezultatai
- Prieš įgyvendinimą paleistas modalų testas nepraėjo dėl `ERR_MODULE_NOT_FOUND` (`demo-modal.mjs` dar neegzistavo) — tai buvo numatyta RED patikra.
- Po įgyvendinimo: `node --test homework/symptom-intake/*.test.mjs` — **9 testai praėjo, 0 nepraėjo**.
- `node --check` patvirtino pakeistų JavaScript modulių sintaksę.
- Patikrinta, kad modalo HTML ID unikalūs, o reikalaujami dialogo ID yra.
- Patikrinta, kad esamas `validation.mjs` nepakeistas.
- Nepriklausoma kodo peržiūra nerado saugos ar logikos blokatorių.
- **Naršyklės patikra neatlikta:** Chromium įrankis nepasileido, nes trūksta `libnspr4.so` ir kitų sisteminių bibliotekų; sistemoje nėra kitos naršyklės.
- **Ekrano nuotrauka nepadaryta.** `test-results.txt` yra tikras tekstinis testo išrašas, bet jis nepakeičia reikalautos sėkmingo testo screenshot.

## Refleksija
**Kas pavyko:** pasirinktas nedidelis, aiškiai apribotas pjūvis; neutralūs vietaženkliai leido parodyti rezultatų ekrano sąveiką nekuriant nepagrįstų medicininių teiginių. TDD ciklas buvo matomas: pirmiausia parašytas testas, užfiksuota tikėtina nesėkmė, po minimalaus įgyvendinimo testai tapo žali. Natyvus `<dialog>` leido išvengti papildomos bibliotekos, o simptomų validacijos logika liko nepakeista.

**Kas nepavyko / ribotumai:** trūkstami `/grill-me`, `/to-spec`, `/to-tickets`, `/implement` ir `/code-review` komandų skills neleido pažodžiui naudoti užduotyje nurodytų slash komandų. Naršyklės patikra ir screenshot nepavyko dėl trūkstamų Chromium sisteminių bibliotekų; todėl modalas dar nepatvirtintas tikrame naršyklės lange.

**Kaip ciklą pritaikiau Medarnei:** iš pradžių atskyriau produkto kryptį nuo mokomojo prototipo, su kūrėju patikslinau medicininio turinio ribą, tada intent → specifikacijos → užduočių seka virto nedideliu UI pakeitimu ir testais. Tokia eiga Medarnėje padeda prieš kūrimą aiškiai fiksuoti saugos, privatumo ir neapibrėžtumo ribas.

## Dar liko
1. Atkurti arba pateikti suderinamą Chromium aplinką ir patikrinti modalą klaviatūra siaurame bei plačiame lange.
2. Paleisti sėkmingus testus ir padaryti tikrą ekrano nuotrauką atsiskaitymui.
3. Pagal browser integracinę patikrą patvirtinti ar pataisyti natyvaus dialogo elgseną.

**Šaltiniai / įrodymai:** `intent.md`, `specification.md`, `tasks.md`, `test-results.txt`, `code-review.md`.
