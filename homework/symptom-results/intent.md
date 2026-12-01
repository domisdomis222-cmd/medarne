# Rezultatų ekrano maketo modalas simptomų įvedimo prototipe — intent

## Problema
Medarnės numatyta produkto kryptis apima simptomų atpažinimą ir galimų diagnozių pasiūlymus, tačiau tokios informacijos pateikimas gali būti klaidingai suprastas kaip individuali diagnozė. Esamame simptomų įvedimo prototipe nėra būdo parodyti, kaip galėtų atrodyti rezultatų ekrano struktūra, neapsimetant, kad sistema atliko vertinimą.

## Tikslas
Esamame simptomų įvedimo prototipe pridėti atskirą mygtuką, atveriantį modalinį langą su neutraliu, fiksuotu rezultatų maketu. Maketas neturi medicininio turinio ir nėra susietas su naudotojo įvestimi.

## Naudotojo poreikis
„Noriu pamatyti, kaip galėtų atrodyti Medarnės rezultatų ekrano struktūra, negaudamas demonstracinių teiginių, kuriuos būtų galima palaikyti medicininiu vertinimu.“

## Patvirtinti sprendimai
- Rezultatų maketas rodomas esamame `homework/symptom-intake` prototipe.
- Atskiras mygtukas „Peržiūrėti demonstracinį maketą“ atveria modalą; jis nėra susietas su simptomų formos pateikimu.
- Rodomas fiksuotas maketas su aiškiai pažymėtais neutraliais vietaženkliais.
- Nenaudojami medicininiai teiginiai, individualizuotos išvados ar tikri pacientų duomenys.

## Sėkmės kriterijai
- Lietuviškame, mobiliam ekranui pritaikytame prototipe atskiras mygtukas atveria rezultatų maketo modalą.
- Aiškiai nurodoma, kad tai demonstracinis maketas, neanalizuojantis įvesties ir neteikiantis medicininio vertinimo.
- Vietaženkliai nėra medicininis turinys; modalas nepriklauso nuo naudotojo įvesties.
- Modalą galima klaviatūra uždaryti ir uždarius fokusas grįžta į jį atvėrusį mygtuką.
- Jokie simptomų ar asmens duomenys nesiunčiami į tinklą, išorinę API ar naršyklės saugyklą.
- Pagrindinė sąveika ir vietaženklių turinio ribos patikrinamos automatiniais testais.

## Ne tikslas šiame pjūvyje
- Simptomų analizė ar individualizuotos galimų diagnozių išvados.
- Medicininių priežasčių pavyzdžiai, klinikiniai teiginiai ar gydymo rekomendacijos.
- AI/ML modelio, API, serverio ar duomenų bazės integracija.
- Paskyros kūrimas, duomenų saugojimas ar tikra registracija pas gydytoją.
- Produkcinė medicininė funkcija arba teisinės / klinikinės atitikties patvirtinimas.

## Rizikos ir saugos ribos
- Vietaženkliai turi būti aiškiai atpažįstami kaip maketo tekstas, kad nebūtų palaikyti realiu rezultatu.
- Modalas negali sudaryti įspūdžio, kad rezultatas susijęs su naudotojo simptomais.
- Demonstracijai nenaudoti realių sveikatos duomenų.
- Maketas nepakeičia konsultacijos su sveikatos priežiūros specialistu ir neturi būti pateikiamas kaip medicininė paslauga.

## Atviri klausimai užduočių etape
- Kaip esamo projekto struktūroje geriausiai įdiegti modalą ir jo elgsenos testus nekeičiant simptomų formos elgsenos?
- Kokie tikslūs testų vykdymo ir ekrano nuotraukos įrodymo žingsniai bus naudojami?

## Proceso pastaba
Planavimo etapas atliktas pokalbiu, nes `/grill-me` skill / komanda bibliotekoje nerasta. Apimtis atnaujinta kūrėjui patvirtinus integraciją į esamą `symptom-intake` prototipą.
