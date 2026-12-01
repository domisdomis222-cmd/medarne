# Užduotys — simptomų aprašymo pradžios srautas

## T1. Simptomų įvesties sąsaja
- [ ] Sukurti semantinę, lietuvišką formą ir responsyvų prototipo vaizdą.
- [ ] Pridėti aiškų demonstracinės versijos ir medicininio vertinimo ribų tekstą.
- [ ] Patikrinti 320px ir darbalaukio plotį.
- **Priėmimas:** įvesties sritis ir atsakomybės tekstas matomi bei suprantami.

## T2. Vietinė įvesties validacija
- [ ] Priimti tik 10–500 simbolių (apkarpius kraštinius tarpus).
- [ ] Klaidos pranešimas turi būti susietas su lauku ir prieinamas ekrano skaitytuvui.
- [ ] Galiojančios formos pateikimas rodo patvirtinimą be medicininio įvertinimo.
- **Priėmimas:** ribiniai testai 0, 9, 10, 500, 501 simbolių praeina.

## T3. Privatumo patikra
- [ ] Užtikrinti, kad forma nekuria tinklo užklausų ir nenaudoja `localStorage` / `sessionStorage`.
- [ ] Naudoti vien sintetinį tekstą bandant.
- **Priėmimas:** statinė peržiūra ir naršyklės bandymas patvirtina, kad nieko nesiunčiama.

## T4. Peržiūra ir įrodymas
- [ ] Paleisti automatinius testus ir peržiūrėti pakeitimus.
- [ ] Rankiniu būdu išbandyti klaidos ir sėkmės būsenas siaurame viewport.
- [ ] Padaryti ekrano nuotraukas be asmens / sveikatos duomenų.
- **Priėmimas:** testai žali, peržiūros išvados užrašytos, pridėta tikra prototipo ekrano nuotrauka.
