# Galimų simptomų priežasčių rezultatų ekrano maketas — specifikacija

**Būsena:** mokomasis UI prototipas; ne medicininė funkcija ir ne individualizuotas įvertinimas.

## Apimtis
Esamame simptomų įvedimo prototipo ekrane pridedamas atskiras mygtukas, atveriantis modalinį langą. Modalas rodo statinį rezultatų ekrano maketą su neutraliais vietaženkliais. Jis nėra susietas su įvesties lauku ar formos pateikimu.

## Sąveikos eiga
1. Įvesties ekrane šalia simptomų formos pateikiamas atskiras mygtukas „Peržiūrėti demonstracinį maketą“.
2. Paspaudus mygtuką atveriamas modalinis langas su aiškia antrašte, kad tai demonstracinio rezultato maketo peržiūra, o ne naudotojo įvesties analizė.
3. Maketo turinys sudarytas tik iš neutralių vietaženklių, pavyzdžiui, „Rezultato antraštė“ ir „Vietaženklių turinys“. Jokių simptomų, galimų priežasčių, diagnozių, gydymo ar kitų medicininių teiginių nepateikiama.
4. Modalą galima užverti aiškiu „Uždaryti“ mygtuku arba klavišu Escape. Uždarius fokusas grąžinamas jį atvėrusiam mygtukui.
5. Simptomų įvesties forma ir jos pateikimo elgsena nekeičiama; formos pateikimas neatveria modalo.

## Funkciniai reikalavimai
- Modalo atidarymas nepriklauso nuo to, ar įvesties laukas tuščias, ar jame yra tekstas.
- Modalo turinys visada toks pats ir negauna simptomų įvesties.
- Atidarymas / uždarymas nekeičia formos lauko reikšmės, nesukelia puslapio perkrovimo, tinklo užklausos ar saugojimo naršyklės saugykloje.
- Modalas turi aiškią antraštę, su kuria susieta dialogo semantika (`aria-labelledby`). Fonas, kai modalas atidarytas, nėra sąveikaujamas.
- Mygtukai turi aiškius lietuviškus pavadinimus; matomas klaviatūros fokusas.

## Turinys ir saugos ribos
- Matomas pranešimas: „Tai tik demonstracinio maketo peržiūra. Ji neanalizuoja jūsų įvesties ir nepateikia medicininio vertinimo.“
- Visi rezultatų laukai pažymėti kaip vietaženkliai; nenaudojami realistiškai skambantys medicininiai pavyzdžiai.
- Nenaudojami realūs pacientų duomenys, medicininiai šaltiniai ar AI/API generuojamas turinys.
- Prototipas neturi būti pristatomas kaip veikianti simptomų analizės funkcija.

## Ne funkciniai reikalavimai
- Sąsajos tekstas lietuvių kalba; modalas patogus siaurame ir plačiame ekrane.
- Naudojami semantiniai HTML elementai ir prieinamas modalinio dialogo modelis; valdymas galimas klaviatūra.
- Nenaudojamos papildomos bibliotekos, tinklo užklausos, slapukai ar naršyklės saugykla.

## Priėmimo kriterijai
- [ ] Atskiras „Peržiūrėti demonstracinį maketą“ mygtukas atveria modalą nepriklausomai nuo įvesties lauko turinio.
- [ ] Atidarytas modalas aiškiai įvardija save kaip demonstracinį maketą, neanalizuojantį naudotojo įvesties.
- [ ] Modale rodomi tik neutralūs, aiškiai pažymėti vietaženkliai; nėra medicininių teiginių.
- [ ] „Uždaryti“ mygtukas užveria modalą; Escape taip pat užveria.
- [ ] Uždarius modalą fokusas grįžta į jį atvėrusį mygtuką.
- [ ] Atidarius ir uždarius modalą, įvestas tekstas nepakeičiamas ir neperduodamas į modalą.
- [ ] Modalo veiksmai nesukelia formos pateikimo, puslapio perkrovimo, tinklo užklausos ar duomenų saugojimo.
- [ ] Patikrinta klaviatūros sąveika ir siauro bei plataus ekrano išdėstymas.

## Patikrinimo ribos
Automatiniais testais tikrinti atidarymą, uždarymą, Escape, fokusą ir įvesties nepriklausomumą. Rankiniu būdu patikrinti klaviatūros veikimą bei vaizdą siaurame ir plačiame lange. Visuose bandymuose naudoti tik sintetinį tekstą.

## Proceso pastaba
Specifikacija parengta rankiniu būdu pagal kūrėjo patvirtintus sprendimus. `/to-spec` skill / komanda bibliotekoje nerasta; jos naudojimas neteigiamas.
