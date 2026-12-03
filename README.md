# Bokapp

En React-applikasjon der du kan søke etter bøker, utforske kategorier og lagre favoritter. Data og omslag hentes fra Open Library API.

## Funksjoner

- Søk etter bøker på tittel
- Paginering med sidetall og piler
- Kategorimeny med 13 kategorier: Fiction, Mystery, Thriller, Romance, Fantasy, Morality, Society, Power, Justice, Adventure, Tragedy, War og Philosophy
- Detaljside som en åpen bok med omslag, forfatter, første utgivelsesår, antall utgaver og kategorier
- Lenke til boka på Open Library
- Favoritter som lagres i localStorage, med bokmerke på favorittbøker
- Loading-status og feilmeldinger
- Responsivt design
- Knapper for å gå til startsiden og til toppen av siden

## Teknologier

- React (med hooks som useState, useEffect og useContext)
- Vite
- react-router-dom med createBrowserRouter
- Global CSS (`index.css`)
- localStorage for favoritter
- Open Library API (ingen API-nøkkel nødvendig)
- GitHub Pages for publisering (`gh-pages`)

## Kom i gang

Du trenger en nyere versjon av Node.js.

1. Klon prosjektet:

```
git clone https://github.com/siannon91/gutendex-bokapp.git
cd gutendex-bokapp
```

2. Installer pakkene:

```
npm install
```

3. Start utviklingsserveren:

```
npm run dev
```

4. Åpne adressen som vises i terminalen. Siden ligger under `/gutendex-bokapp/`, så adressen er vanligvis `http://localhost:5173/gutendex-bokapp/`.

Publisering til GitHub Pages:

```
npm run deploy
```

## API

Appen bruker Open Library API (https://openlibrary.org/developers/api). Det trengs ingen API-nøkkel.

- Søk og hovedside: `search.json?q=...` med `page` og `limit`
- Kategorier: `subjects/NAVN.json` med `limit` og `offset`
- Bokdetaljer: søk med `key:/works/ID`
- Omslag: `covers.openlibrary.org/b/id/OMSLAGS-ID-L.jpg`

Alle bøkene konverteres til samme format i `src/api/openLibrary.js`, slik at kort, detaljside og favoritter bruker de samme feltene.

## Kjente begrensninger

- Open Library har en grense på omtrent én forespørsel per sekund, så det kan komme feilmeldinger hvis man bytter side veldig raskt.
- Ikke alle bøker har omslag. Da vises en pergamentboks med teksten «Ingen omslag».
- Kategoriene hentes fra emnene i Open Library. Emnene på detaljsiden kan være på forskjellige språk.

## Live-versjon

https://siannon91.github.io/gutendex-bokapp/