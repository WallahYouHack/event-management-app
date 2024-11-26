[![Review Assignment Due Date](https://classroom.github.com/assets/deadline-readme-button-22041afd0340ce965d47ae6ef1cefeee28c7c493a6346c4f15d667ab976d596c.svg)](https://classroom.github.com/a/bjSkceGD)

# PG6301 eksamen <WTR-eksamen>

## [Heroku] (https://eksamen-pg6301-386f08b2574a.herokuapp.com)

## [Test rapport](link til testrapport)

## [Github-repository] (https://github.com/kristiania-pg6301-2024/pg6301-exam-th0masle)

## Egenutfylling av funksjonelle krav

- [ ] "Brukeren kan melde seg på arrangementer"
  - vi har gjort at en bruker som logger seg inn via google kan melde seg på et event, men det kommer ikke opp noe synlig som bekrefter at man har meldt seg på, utenom at boxen blir checked.
  - det er kun checked/unchecked funksjon, men admin kan ikke se oversikt over antall påmeldte eller hvem som har meldt seg på.
- [ ] "Bruker skal kunne filtrere arrangement på kategori, sted, tid, og søke etter arrangement ved navn"
  - vi har eventer med ulike kategorier, sted, tid og navn, men fikk ikke til å sortere/filtrere dem.
- [ ] "En bruker som er logget inn kan klikke inn på et arrangement for å se detaljer om arrangementet"
  - vi har gjort det slik at kategorien kommer ikke opp normalt ved første øyekast, men dersom man trykker på "details" så kommer det opp hvilken kategori dette eventet tilhører.

## Egenutfylling av tekniske krav

- [x] Oppsett av package.json, vite, express, prettier
- [x] React Router
- [x] Express app
- [x] Kommunikasjon mellom frontend (React) og backend (Express)
- [x] Deployment til Heroku
- [x] Bruk av MongoDB
- [x] OpenID Connect
- [ ] Tester med dokumentert testdekning
  - Hadde litt problemer med testing dessverre så ble ikke så mange av de.
