# Simptomų aprašymo srautas — specifikacija

**Būsena:** mokomasis prototipas, ne produkcinė medicinos funkcija.

## Srauto apimtis
Vienas puslapis: įvesties forma → lokali validacija → patvirtinimo būsena. Nėra serverio, tinklo užklausų, paskyros, saugojimo ar medicininio turinio generavimo.

## Funkciniai reikalavimai
1. Puslapyje lietuviškai nurodoma aprašyti sveikatos rūpestį savais žodžiais.
2. Teksto laukas yra privalomas, ribojamas iki 500 simbolių, o pagalbinis tekstas paaiškina, kad reikia bent 10 simbolių.
3. Pateikus trumpesnį nei 10 simbolių (apkarpius tarpus) arba tuščią tekstą, forma lieka įvesties būsenoje ir parodo prieinamą klaidos pranešimą.
4. Galiojantį tekstą pateikus, rodomas patvirtinimas, neatskleidžiantis išgalvotos analizės ar diagnozės.
5. Pateikta forma neturi siųsti duomenų į tinklą ar saugoti jų naršyklės saugykloje.
6. Matomai atskiriama demonstracinė būsena ir tai, kad prototipas neteikia medicininio vertinimo.

## Ne funkciniai reikalavimai
- Mobilus dizainas dera su esamo puslapio ramiomis žaliomis / šiltomis spalvomis.
- Naudojami semantiniai HTML elementai, matoma formos etiketė ir pranešimai, kuriuos gali perskaityti pagalbinės technologijos (`aria-live`).
- Visa forma naudojama klaviatūra.
- Jokių trečiųjų šalių bibliotekų ar sveikatos duomenų.

## Būsenos
- **Pradinė:** raginimas, ribos ir tuščias įvesties laukas.
- **Klaida:** aiškus tekstas apie 10–500 simbolių ribą; fokusas lieka valdomas.
- **Patvirtinta:** pranešama, kad demonstracijoje įvestis apdorota tik vietoje; nenurodoma diagnozė ir nežadamas tolesnis medicininis veiksmas.

## Priėmimo kriterijai
- [ ] 0 simbolių ir 9 simboliai atmetami su klaida.
- [ ] 10 simbolių ir 500 simbolių priimami.
- [ ] 501 simbolis negali būti įvestas į lauką.
- [ ] Pateikimas neperkrauna puslapio ir nekuria tinklo užklausos.
- [ ] Puslapyje aiškiai matomas medicininis atsakomybės apribojimas.
- [ ] Patikrinta siaurame ir plačiame viewport.

## Medicininės saugos / privatumo riba
Ši sąsaja tik demonstruoja teksto įvedimo sąveiką. Ji nėra skirta simptomams įvertinti, diagnozuoti, rekomenduoti gydymą ar pakeisti specialistą. Į lauką negalima vesti realių pacientų duomenų; demonstraciniai bandymai turi naudoti sintetinį tekstą.
