# Kodo peržiūros išvados — rezultatų maketo modalas

**Peržiūros tipas:** nepriklausoma peržiūra, atskiras subagentas; failų turinio peržiūra, nes projektas nėra Git repozitorija.

**Verdiktas:** peržiūra praėjo; nerasta blokuojančių saugos ar logikos problemų.

## Patikrinta
- Mygtukas „Peržiūrėti demonstracinį maketą“ yra `type="button"` ir atskiras nuo formos pateikimo (`homework/symptom-intake/index.html`).
- Modalas turi `aria-labelledby` ir `aria-describedby`, aiškiai nurodo, kad neanalizuoja įvesties, o jo turinys yra neutralūs vietaženkliai (`index.html`).
- Valdiklis atidaro dialogą, perkelia fokusą į uždarymo mygtuką, uždaro mygtuku arba Escape ir užvėrus grąžina fokusą į atvėrusį mygtuką (`demo-modal.mjs`).
- Modalo valdiklyje nėra tinklo ar naršyklės saugyklos operacijų.
- Esama simptomų validacija nepakeista; visi 9 Node testai praėjo.

## Išvados
- **Saugos problemos:** nerasta.
- **Logikos klaidos:** nerasta.
- **Nepriklausomo peržiūrėtojo pasiūlymas:** pridėti naršyklės integracinį testą, kuris patikrintų natyvaus `<dialog>` atidarymą, Escape ir fokuso grąžinimą.

## Ribotumai
- Tikro naršyklės bandymo atlikti nepavyko: Browser Automation Chromium nepasileido, nes trūksta `libnspr4.so` ir kitų sisteminių bibliotekų; sistemoje nerasta alternatyvios naršyklės.
- Dėl tos pačios priežasties nepadaryta prašyta sėkmingo testo ekrano nuotrauka. Testų tekstinis išrašas išsaugotas `test-results.txt`, bet jis nėra ekrano nuotrauka.
- Peržiūrėtas esamas failų turinys; git diff nebuvo prieinamas, nes projekto aplankas nėra Git repozitorija.
