# Medarnė: simptomų aprašymo pradžios srautas — intent

## Problema
Žmogus, norintis geriau suprasti savo sveikatos rūpestį, turi turėti aiškią ir paprastą vietą trumpai aprašyti, kas paskatino jį ieškoti informacijos. Dabartiniame Medarnės prototipe tokio produkto srauto nėra — yra tik informacinis projekto puslapis.

## Tikslas
Sukurti vieną nedidelį, veikiantį sąsajos prototipą: naudotojas įveda simptomų aprašymą, gauna aiškią įvesties būseną ir supranta šio prototipo ribas.

## Naudotojo poreikis
„Noriu trumpai aprašyti, kas man kelia rūpestį, ir suprasti, kas šiame prototipe nutiks su mano tekstu.“

## Sėkmės kriterijai
- Lietuviškame, mobiliam ekranui pritaikytame puslapyje galima įvesti tekstą ir pateikti aprašymą.
- Tuščias arba per trumpas tekstas nepriimamas; klaida aiškiai paaiškina, ką pataisyti.
- Priėmus tekstą rodoma patvirtinimo būsena.
- Aiškiai pasakyta, kad tai demonstracinis prototipas, neteikiantis diagnozės ar medicininio vertinimo.
- Tekstas nėra siunčiamas į serverį, išorinę API ar išsaugomas.

## Ne tikslas šiame pjūvyje
- Simptomų analizė, galimų diagnozių pateikimas ar gydymo rekomendacijos.
- Paskyros kūrimas, duomenų bazė, AI/API integracija ar sveikatos duomenų saugojimas.
- Gydytojo paieška, registracija ar vizito rezervavimas (tai atskiras būsimas srautas).
- Produkcinis medicinos įrankis ar teisinio atitikties patvirtinimas.

## Prielaidos ir rizikos
- Tai projekto kūrėjo patvirtintos bendros produkto krypties (simptomų atpažinimas, galimų diagnozių pasiūlymai, vizito registravimas) dalis, bet tik pirmas sąsajos žingsnis.
- Jokie realūs pacientų ar sveikatos duomenys nenaudojami bandymams.
- Prieš bet kokį realų medicininį vertinimą reikėtų atskiro klinikinio, saugos, privatumo ir teisinio įvertinimo.

## Atvira patikra
Su tiksliniais naudotojais patikrinti, ar įvesties raginimas ir privatumo paaiškinimas suprantami, ir tik tada detalizuoti kitus srauto žingsnius.
