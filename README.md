# Tapahtumasovellus (React + PHP)

Tämä projekti on tapahtumasovellus, jossa käyttäjät voivat:
- rekisteröityä ja kirjautua
- ilmoittautua tapahtumiin
- tarkastella omaa profiiliaan

Admin-käyttäjä voi:
- tarkastella kaikkia tapahtumia ja ilmoittautumisia
- poistaa ilmoittautumisia
- hallinnoida käyttäjätilejä

---

## Teknologiat

**Frontend**
- React
- JavaScript
- Bootstrap

**Backend**
- PHP
- MySQL
- REST-tyyliset API-endpointit

---

## Setup
1. Kloonaa repo
2. Luo `.env.example` pohjalta `.env`
3. Aja frontend

---

## Projektin rakenne
/src # React frontendin lähdekoodi
/php-backend # PHP backend
/config # Konfiguraatiot (ei versionhallinnassa)

## Huomioita
- Projektissa käytetään fetch-pyyntöjä backendin API-endpointteihin
- Kaikki henkilökohtaiset tiedot ja palvelinpolut on poistettu versionhallinnasta

## Jatkokehitysideoita:
- Lomakkeella lähetetyt palautteet näkyviin admin-paneeliin
- Uusien tapahtumien lisääminen/luonti admin-paneelissa
- Kirjautuneen käyttäjän henkilötietojen (etunimi, sukunimi, email) automaattinen täyttö palautelomakkeelle

