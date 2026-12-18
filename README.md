# VERSIONE BASE — Spotify Clone in Redux

App React ispirata a Spotify: una Home con tre sezioni di brani, la ricerca e i preferiti. Lo stato è gestito con Redux Toolkit e i brani arrivano dal proxy Deezer di Strive School.

Progetto della settimana 11 del master EPICODE: React con Vite, React Router, Redux Toolkit, Bootstrap 5.3 con React-Bootstrap e icone di React Icons.

Questa è la **versione base** della consegna; le versioni intermedia, avanzata ed extra arriveranno dopo.

---

## ▶️ Avvio

1. Installare le dipendenze:
   ```bash
   npm install
   ```
2. Avviare il server di sviluppo e aprire l'indirizzo che compare nel terminale:
   ```bash
   npm run dev
   ```

Non serve nessuna chiave: il proxy di Deezer risponde senza autenticazione. Il `.env` è comunque nel `.gitignore`, pronto se in futuro servisse la chiave di RapidAPI.

Serve la connessione a internet: i brani e le copertine arrivano da Deezer.

---

## 📋 Piano d'azione

Il lavoro è stato diviso in step, ognuno provato prima di passare al successivo.

### Step 1 — Setup

1. Dipendenze: `react-router`, `@reduxjs/toolkit`, `react-redux`, `bootstrap`, `react-bootstrap`, `react-icons`.
2. Pulizia del template di Vite, CSS di Bootstrap in `main.jsx`, `.env` nel `.gitignore`.
3. Prova dell'endpoint `search?q=` per vedere la forma della risposta (`data[]` con `id`, `title`, `artist.name`, `album.cover_medium`).

### Step 2 — Redux

4. `store.js` con tre slice: `liked`, `search` e `home`.
5. `createAsyncThunk` per la ricerca (`searchSongs`) e per le sezioni della Home (`fetchHomeSection`).

### Step 3 — Rotte e layout

6. Rotte `/`, `/search` e `/preferiti` dentro un `Layout` comune con `<Outlet />`.
7. Sidebar con logo, link e form di ricerca.

### Step 4 — Componenti e pagine

8. Card del brano, griglia, cuore dei preferiti e sezione con caricamento, errore e lista vuota.
9. Pagine `Home`, `SearchResults` e `Liked`.

---

## 🗂️ Struttura dei file

| File                               | Scopo                                                                                     |
| ---------------------------------- | ----------------------------------------------------------------------------------------- |
| `index.html`                       | Pagina che ospita l'app, con il tema scuro di Bootstrap (`data-bs-theme="dark"`)          |
| `src/main.jsx`                     | Monta `App` dentro `Provider` (Redux) e `BrowserRouter`, e carica il CSS di Bootstrap     |
| `src/App.jsx`                      | Le rotte                                                                                  |
| `src/api/deezer.js`                | `fetchSongs`: la chiamata a `search?q=` con `fetch`                                       |
| `src/redux/store.js`               | Lo store con i tre reducer                                                                |
| `src/redux/likedSlice.js`          | I preferiti: `toggleLiked` e i selettori `selectLikedSongs` e `selectIsLiked`             |
| `src/redux/searchSlice.js`         | La ricerca: il thunk `searchSongs` e il selettore `selectSearch`                          |
| `src/redux/homeSlice.js`           | Le sezioni della Home: il thunk `fetchHomeSection` e il selettore `selectHomeSection`     |
| `src/utils/homeSections.js`        | Le tre sezioni della Home: testo da cercare e titolo                                      |
| `src/pages/Home.jsx`               | Home: titolo e una `HomeSection` per ogni categoria                                       |
| `src/pages/SearchResults.jsx`      | Risultati della ricerca                                                                   |
| `src/pages/Liked.jsx`              | Brani preferiti                                                                           |
| `src/components/Layout.jsx`        | Sidebar a sinistra e contenuto della pagina (`<Outlet />`) a destra                       |
| `src/components/Sidebar.jsx`       | Logo, link a Home e Preferiti, form di ricerca                                            |
| `src/components/SearchForm.jsx`    | Il campo di ricerca                                                                       |
| `src/components/HomeSection.jsx`   | Una sezione della Home: carica i suoi brani e ne mostra 6 pescati a caso                  |
| `src/components/SongsSection.jsx`  | Titolo e griglia di brani, con spinner, errore e messaggio per la lista vuota             |
| `src/components/SongGrid.jsx`      | La griglia responsive di card                                                             |
| `src/components/SongCard.jsx`      | Card del brano: copertina, titolo, artista e cuore                                        |
| `src/components/LikeButton.jsx`    | Il cuore che aggiunge o toglie il brano dai preferiti                                     |

---

## 🧭 Rotte

| Rotta          | Pagina          | Cosa mostra                                                                     |
| -------------- | --------------- | ------------------------------------------------------------------------------- |
| `/`            | `Home`          | Tre sezioni di brani: Rock, Pop, Hip hop, 6 brani a caso per genere              |
| `/search?q=…`  | `SearchResults` | I brani trovati: legge `q` con `useSearchParams` (es. `/search?q=pink floyd`)   |
| `/preferiti`   | `Liked`         | I brani salvati con il cuore                                                    |

`BrowserRouter` sta in `main.jsx`, `Routes` e `Route` in `App.jsx`. Le tre rotte sono figlie di una `Route` senza `path` con `element={<Layout />}`: così sidebar e contenuto condividono lo stesso layout. Più link portano alla Home (logo e voce «Home»), ma la rotta è una sola.

---

## 🌐 API — Deezer (proxy Strive School)

| Cosa                 | Endpoint                                                              | Dove                                   |
| -------------------- | --------------------------------------------------------------------- | -------------------------------------- |
| Ricerca dei brani    | `https://striveschool-api.herokuapp.com/api/deezer/search?q=<testo>`  | `fetchSongs`: Home e risultati         |

```js
export const fetchSongs = async (query, signal) => {
	const response = await fetch(`${BASE_URL}search?q=${encodeURIComponent(query)}`, { signal });
	if (!response.ok) {
		throw new Error(`Errore nel caricamento dei brani (${response.status})`);
	}
	const data = await response.json();
	return data.data;
};
```

- `encodeURIComponent` protegge i caratteri speciali (`&`, `?`, `/`) del testo cercato.
- `signal` permette di annullare la richiesta.
- Se `response.ok` è falso, l'errore contiene lo `status` della risposta.

---

## 🗃️ Redux

Lo store ha tre parti:

| Slice    | Stato                                                      | Cosa fa                                                              |
| -------- | ---------------------------------------------------------- | -------------------------------------------------------------------- |
| `liked`  | `{ songs: [] }`                                            | `toggleLiked(song)`: aggiunge il brano intero se manca, lo toglie se c'è |
| `search` | `{ songs, isLoading, fetchError }`                         | Risultati dell'ultima ricerca, gestiti da `searchSongs`              |
| `home`   | `{ rock: { songs, isLoading, fetchError }, ... }`         | Una voce per sezione, con la query come chiave                       |

### `likedSlice`

Salva il **brano intero** e non solo l'id: la pagina Preferiti mostra copertina, titolo e artista senza richiedere niente al server. Nel reducer si può usare `push` e `splice` perché `createSlice` usa Immer, che crea lo stato nuovo al posto nostro.

### `createAsyncThunk`

```js
export const searchSongs = createAsyncThunk('search/searchSongs', (query, { signal }) => fetchSongs(query, signal));
```

Il thunk genera da solo tre action, gestite in `extraReducers`:

| Action      | Cosa cambia                                                                 |
| ----------- | --------------------------------------------------------------------------- |
| `pending`   | `isLoading: true`, risultati e errore azzerati                              |
| `fulfilled` | `songs` con i brani arrivati, `isLoading: false`                            |
| `rejected`  | `fetchError` con il messaggio; se la richiesta è stata annullata non fa nulla |

### Annullare la richiesta precedente

```jsx
useEffect(() => {
	if (!query) return;
	const promise = dispatch(searchSongs(query));
	return () => promise.abort();
}, [dispatch, query]);
```

`dispatch` di un thunk restituisce una promise con il metodo `abort()`, che attiva il `signal` passato a `fetch`. Se `q` cambia prima che arrivi la risposta, la cleanup annulla la ricerca vecchia; nel reducer `rejected`, `action.meta.aborted` è vero e l'errore non viene mostrato.

---

## ⚙️ Componenti

### Le pagine

| Pagina          | Come funziona                                                                                                    |
| --------------- | ---------------------------------------------------------------------------------------------------------------- |
| `Home`          | Titolo e, con `.map()` su `HOME_SECTIONS`, una `HomeSection` per categoria                                       |
| `SearchResults` | Legge `q` dall'indirizzo, avvia `searchSongs` e mostra «Risultati per "…"». Senza `q` invita a scrivere qualcosa |
| `Liked`         | Legge i preferiti con `selectLikedSongs` e li mostra nella stessa griglia                                        |

### I componenti UI

| Componente     | Cosa fa                                                                                                                       |
| -------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `Layout`       | `Container` con due colonne: sidebar e `<main>` con l'`<Outlet />`                                                            |
| `Sidebar`      | Logo (link alla Home), `Nav` con `NavLink` di React Router (la voce della pagina aperta è evidenziata), form di ricerca      |
| `SearchForm`   | Input controllato con `useState`. Al submit, se il testo non è vuoto, `useNavigate` porta su `/search?q=<testo>`              |
| `HomeSection`  | Carica la sua sezione con `fetchHomeSection` e annulla la richiesta se il componente viene smontato                          |
| `SongsSection` | Titolo, `Spinner` durante il caricamento, `Alert` in caso di errore, messaggio se non ci sono brani, griglia se ci sono       |
| `SongGrid`     | `Row` e `Col` di Bootstrap: 2 card per riga su telefono, fino a 6 su schermi larghi. `key` è l'id del brano                    |
| `SongCard`     | `Card` con copertina, titolo e artista (tagliati con `text-truncate` se troppo lunghi) e il cuore                             |
| `LikeButton`   | Legge `selectIsLiked` e fa `dispatch(toggleLiked(song))`. Cuore pieno se il brano è nei preferiti, vuoto se no                |

---

## 🚧 Errori e casi limite

| Situazione                         | Cosa succede                                                    |
| ---------------------------------- | --------------------------------------------------------------- |
| Ricerca vuota (o solo spazi)       | Nessuna azione: né cambio di pagina né chiamata                 |
| `/search` senza `q`                | Messaggio che invita a scrivere qualcosa, nessuna chiamata      |
| Ricerca senza risultati            | «Nessun brano trovato. Prova con un altro nome.»                |
| Errore del server                  | `Alert` rosso con il codice di stato                            |
| Due ricerche ravvicinate           | La prima viene annullata, nessun errore mostrato                |
| Nessun preferito                   | Messaggio che spiega come aggiungerne uno                       |

---

## 🧩 Stile — solo Bootstrap

Nella versione base nessun foglio CSS scritto a mano: tutto viene dai componenti di React-Bootstrap (`Container`, `Row`, `Col`, `Card`, `Nav`, `Form`, `InputGroup`, `Button`, `Spinner`, `Alert`) e dalle classi di utilità (`rounded-3`, `text-success`, `text-truncate`, `sticky-top`…).

- Il tema scuro è quello di Bootstrap 5.3, attivato con `data-bs-theme="dark"` sul tag `<html>`.
- Il verde di Spotify è `success` di Bootstrap (`text-success`, `variant='success'`).
- Come in Spotify, la sidebar e il contenuto sono riquadri con gli angoli arrotondati su uno sfondo più scuro.
- Nella versione base i colori erano fissi (`bg-black`, `bg-dark`, `text-white`); con il tema chiaro/scuro sono diventati classi che seguono il tema (`bg-body`, `bg-body-tertiary`, `bg-body-secondary`, `text-body`): vedi «Tema chiaro/scuro» più sotto.
- Nelle versioni successive si aggiunge un solo foglio CSS, `src/styles/global.css`: vedi «Palette e card della sidebar» in fondo.

---

## ✅ Riepilogo requisiti — versione base

**Rotte e layout**

- ✅ React Router con un `Layout` comune e `<Outlet />`.
- ✅ Tre rotte: Home (`/`), Risultati di ricerca (`/search?q=…`), Preferiti (`/preferiti`).
- ✅ Sidebar con i link a Home e Preferiti; logo e voce «Home» portano alla stessa rotta.

**Home**

- ✅ Tre sezioni di brani per genere: Rock, Pop, Hip hop, con 6 brani pescati a caso a ogni visita (vedi «Sezioni casuali» in fondo).

**Ricerca**

- ✅ Il form nel layout comune porta su `/search?q=<testo>`.
- ✅ `SearchResults` legge `q` con `useSearchParams` e avvia `searchSongs`.
- ✅ La pagina mostra «Risultati per "…"» con le card dei brani.

**Preferiti**

- ✅ Cuore su ogni brano: lo aggiunge ai preferiti e diventa pieno.
- ✅ Un secondo clic lo toglie.
- ✅ `likedSlice` salva il brano intero e la pagina Preferiti lo mostra.

---


# VERSIONE INTERMEDIA

## 🆕 Cosa si aggiunge

| Funzione                             | Dove                                                                      |
| ------------------------------------ | ------------------------------------------------------------------------- |
| Preferiti salvati nel `localStorage` | `utils/localStorage.js`, `redux/store.js`                                 |
| Badge col numero di preferiti        | `components/MainNav.jsx`                                                  |
| Ordinamento dei risultati            | `components/SortSelect.jsx`, `utils/songs.js`, `pages/SearchResults.jsx`  |
| Durata del brano nella card          | `components/SongCard.jsx` (serve a vedere l'ordinamento per durata)       |
| Pagina 404                           | `pages/NotFound.jsx`, rotta `*`                                           |
| Barra in alto sugli schermi stretti  | `components/TopBar.jsx`, `components/Layout.jsx`                          |

### File nuovi

| File                            | Scopo                                                                                        |
| ------------------------------- | -------------------------------------------------------------------------------------------- |
| `src/utils/localStorage.js`     | `loadState` e `saveState`, protette da `try/catch`                                           |
| `src/utils/songs.js`            | `formatDuration` (secondi → «3:05»), `SORT_OPTIONS` e `sortSongs`                            |
| `src/components/Logo.jsx`       | Il logo, link alla Home, usato in sidebar e barra in alto                                    |
| `src/components/MainNav.jsx`    | Le voci Home, Preferiti (con badge) e Risultati di ricerca, usate in sidebar e barra in alto |
| `src/components/TopBar.jsx`     | La barra in alto sugli schermi stretti                                                       |
| `src/components/SortSelect.jsx` | Il select dell'ordinamento                                                                   |
| `src/pages/NotFound.jsx`        | Pagina 404 con il percorso sbagliato e il link alla Home                                     |

---

## 💾 Persistenza

```js
const savedLiked = loadState('liked');

const store = configureStore({
	reducer: { liked: likedReducer, search: searchReducer, home: homeReducer },
	preloadedState: {
		liked: { songs: Array.isArray(savedLiked) ? savedLiked : [] },
	},
});

let lastLikedSongs = store.getState().liked.songs;
store.subscribe(() => {
	const likedSongs = store.getState().liked.songs;
	if (likedSongs === lastLikedSongs) return;
	lastLikedSongs = likedSongs;
	saveState('liked', likedSongs);
});
```

- `preloadedState` mette i preferiti salvati nello store già alla creazione: all'apertura dell'app si vedono subito.
- `Array.isArray` protegge da un valore rovinato nel `localStorage`: in quel caso si parte da una lista vuota.
- `store.subscribe` scatta dopo ogni action, anche quelle della ricerca. Grazie a Immer, se i preferiti non cambiano l'array resta lo stesso: il confronto con `===` evita di riscrivere il `localStorage` per niente.
- `loadState` e `saveState` usano `try/catch`: un JSON non valido o un `localStorage` pieno non rompono l'app.

Nel `localStorage` per ora c'è la voce `liked`. La voce `recent` (ascoltati di recente) arriverà con il player nella versione avanzata: basterà aggiungerla nello stesso modo.

---

## ↕️ Ordinamento

```js
export const sortSongs = (songs, sortBy) => {
	if (sortBy === 'title') return songs.toSorted((a, b) => a.title.localeCompare(b.title));
	if (sortBy === 'duration') return songs.toSorted((a, b) => a.duration - b.duration);
	return songs;
};
```

- Il criterio scelto sta in uno `useState` di `SearchResults`; la lista ordinata invece è **calcolata** a ogni render, non salvata nello stato.
- `toSorted` restituisce un array nuovo: l'array dei risultati nello store non viene modificato (`sort` lo modificherebbe, e lo stato di Redux non si tocca).
- «Rilevanza» è l'ordine in cui l'API restituisce i brani.
- `localeCompare` confronta i titoli secondo le regole dell'alfabeto (maiuscole, accenti).
- Il select compare solo se ci sono almeno due risultati.

---

## 📱 Responsive

| Larghezza      | Layout                                                                                                   |
| -------------- | -------------------------------------------------------------------------------------------------------- |
| Sotto i 992 px | La sidebar sparisce; in alto compare la barra con logo, Home, Preferiti, Risultati di ricerca e ricerca |
| Da 992 px      | Sidebar a sinistra con navigazione e ricerca, contenuto a destra                                         |

La consegna indica 936 px, ma Bootstrap non ha un breakpoint a quella larghezza: ho scelto `lg` (992 px) per restare con le sole classi di Bootstrap (`d-none d-lg-block` per la sidebar, `d-lg-none` per la barra), senza scrivere CSS a mano.

Il form di ricerca compare due volte nella pagina (sidebar e barra, una delle due nascosta): `useId` dà a ogni copia un `id` diverso, così la `label` punta sempre al suo campo.

Il link «Risultati di ricerca» riapre l'ultima ricerca: il `searchSlice` salva la `query` nel caso `pending`.

---

## ✅ Riepilogo requisiti — versione intermedia

**Persistenza**

- ✅ `loadState` in `preloadedState` e `saveState` in `store.subscribe`.
- ✅ I preferiti restano dopo il refresh (voce `liked`).
- ⏳ Voce `recent`: arriva con il player (versione avanzata).

**Badge**

- ✅ Accanto a «Preferiti» il numero dei preferiti.

**Ordinamento**

- ✅ Select con rilevanza, titolo e durata.

**Nessun risultato e 404**

- ✅ Messaggio «Nessun brano trovato» nella ricerca.
- ⏳ Messaggio nella pagina artista: la pagina arriva nella versione avanzata.
- ✅ Pagina 404 per gli indirizzi che non esistono.

**Responsive**

- ✅ Su schermi larghi la sidebar con navigazione e ricerca.
- ✅ Su schermi stretti la barra in alto con Home, Preferiti, Risultati di ricerca e ricerca (a 992 px invece di 936, vedi sopra).

---

# VERSIONE AVANZATA ED EXTRA

## 🆕 Cosa si aggiunge

| Funzione                                   | Dove                                                                          |
| ------------------------------------------ | ----------------------------------------------------------------------------- |
| Player con coda, comandi, ripeti e shuffle | `redux/playerSlice.js`, `components/Player.jsx`, `components/PlayButton.jsx`  |
| Ascoltati di recente                       | `redux/recentSlice.js`, `components/RecentSection.jsx`                        |
| Pagina Artista con RTK Query               | `redux/deezerApi.js`, `pages/Artist.jsx`, `components/ArtistLink.jsx`         |
| Pagina Album (extra)                       | `pages/Album.jsx`, `components/AlbumLink.jsx`                                 |
| Preferiti: conteggio, durata, Riproduci tutti, Svuota | `pages/Liked.jsx`, `clearLiked` in `redux/likedSlice.js`           |
| Tema chiaro/scuro con Context (extra)      | `context/`, `hooks/useTheme.js`, `components/ThemeToggle.jsx`                 |
| Sezioni casuali della Home                 | `fetchHomeSection` in `redux/homeSlice.js`, `pickRandomSongs` in `utils/songs.js` |
| Pulsante «Torna indietro»                  | `components/BackButton.jsx`, `components/Layout.jsx`                          |
| Ultimo brano ricordato alla riapertura     | `redux/store.js` (voce `player` nel `localStorage`)                           |
| Card «Scopri nuova musica»                 | `components/DiscoverCard.jsx`, `utils/discoverGenres.js`                      |
| Card natalizia «È Natale!»                 | `components/ChristmasCard.jsx`, `components/Sidebar.jsx`                      |
| Palette chiara/scura e logo natalizio      | `styles/global.css`, `assets/logo-natale.png`, `components/Logo.jsx`          |

### File nuovi

| File                                | Scopo                                                                                         |
| ----------------------------------- | --------------------------------------------------------------------------------------------- |
| `src/redux/playerSlice.js`          | Coda, indice del brano e `isPlaying`; action `playQueue`, `togglePlay`, `setIsPlaying`        |
| `src/redux/recentSlice.js`          | Gli ultimi 6 brani ascoltati, aggiornati con `extraReducers` su `playQueue`                   |
| `src/redux/deezerApi.js`            | RTK Query: `useGetArtistSongsQuery`, `useGetSongsQuery` e `useGetAlbumQuery`                  |
| `src/context/ThemeContext.js`       | Il Context del tema                                                                           |
| `src/context/ThemeProvider.jsx`     | Stato del tema, salvataggio nel `localStorage` e attributo `data-bs-theme`                    |
| `src/hooks/useTheme.js`             | Custom hook per leggere il tema e `toggleTheme`                                               |
| `src/components/Player.jsx`         | Il player in basso, con l'elemento `<audio>`                                                  |
| `src/components/PlayButton.jsx`     | Il pulsante verde sulla copertina delle card                                                  |
| `src/components/RecentSection.jsx`  | La riga «Ascoltati di recente» della Home                                                     |
| `src/components/ArtistLink.jsx`     | Link a `/artista/:nome`                                                                       |
| `src/components/AlbumLink.jsx`      | Link a `/album/:id`                                                                           |
| `src/components/PageHeader.jsx`     | Intestazione di Preferiti, Artista e Album: immagine, etichetta, titolo, dettagli             |
| `src/components/ThemeToggle.jsx`    | Il pulsante sole/luna                                                                         |
| `src/components/BackButton.jsx`     | La freccia «Torna indietro» in cima al contenuto                                              |
| `src/pages/Artist.jsx`              | I brani di un artista                                                                         |
| `src/pages/Album.jsx`               | Dettagli e brani di un album                                                                  |
| `src/components/DiscoverCard.jsx`   | Card «Scopri nuova musica»: un brano a caso di un genere a caso                               |
| `src/utils/discoverGenres.js`       | I generi da cui pesca la card «Scopri nuova musica»                                           |
| `src/components/ChristmasCard.jsx`  | Card «È Natale!»: 5 canzoni di Natale da ascoltare in coda                                    |
| `src/styles/global.css`             | Palette dei due temi, colori dei componenti di Bootstrap e stili delle card della sidebar    |
| `src/assets/logo-natale.png`        | Il logo dell'app, in versione natalizia                                                       |

### Rotte, in tutto

| Rotta            | Pagina          |
| ---------------- | --------------- |
| `/`              | `Home`          |
| `/search?q=…`    | `SearchResults` |
| `/preferiti`     | `Liked`         |
| `/artista/:nome` | `Artist`        |
| `/album/:id`     | `Album`         |
| `*`              | `NotFound`      |

---

## 🎵 Player

### Lo stato

| Dove                     | Cosa                                   | Perché                                                       |
| ------------------------ | -------------------------------------- | ------------------------------------------------------------ |
| `playerSlice` (Redux)    | `queue`, `currentIndex`, `isPlaying`   | Servono a componenti lontani: le card e il player            |
| `useState` del `Player`  | `currentTime`, `duration`, `volume`, `isRepeat`, `isShuffle` | Servono solo al player                  |

### Una action, due slice

```js
// playerSlice
playQueue: (state, action) => {
	state.queue = action.payload.songs;
	state.currentIndex = action.payload.index;
	state.isPlaying = true;
},

// recentSlice
extraReducers: (builder) => {
	builder.addCase(playQueue, (state, action) => {
		const { songs, index } = action.payload;
		const song = songs[index];
		const others = state.songs.filter((recentSong) => recentSong.id !== song.id);
		state.songs = [song, ...others].slice(0, MAX_RECENT);
	});
},
```

La card passa a `playQueue` la lista in cui si trova e la sua posizione: quella lista diventa la coda. Anche Precedente, Successivo e il passaggio automatico usano `playQueue` con la stessa coda e un altro indice: così **ogni** brano che parte entra negli «Ascoltati di recente».

### L'elemento `<audio>`

- `useRef` dà accesso all'elemento per `play()`, `pause()`, `currentTime` e `volume`.
- Un `useEffect` allinea l'audio a `isPlaying` ogni volta che cambia lo stato o il brano. L'errore `AbortError` di `play()` (brano cambiato prima di partire) viene ignorato; gli altri errori (per esempio il browser che blocca l'autoplay) rimettono `isPlaying` a `false`.
- Eventi del DOM: `onTimeUpdate` aggiorna il tempo, `onLoadedMetadata` la durata, `onEnded` fa partire il brano dopo o ferma il player a fine coda.
- **Ripeti**: l'attributo `loop` fa ricominciare il brano; in quel caso `ended` non arriva.
- **Shuffle**: Successivo e il passaggio automatico scelgono un brano a caso della coda, diverso da quello attuale (`getRandomIndex`).
- **Precedente** sul primo brano della coda lo fa ripartire dall'inizio.
- Barra di avanzamento e volume sono `Form.Range` di Bootstrap: la barra si può cliccare e trascinare.

Il player mostra 0:30 come durata: Deezer dà solo un'anteprima di 30 secondi (`preview`), mentre la card mostra la durata del brano intero.

### L'ultimo brano resta dopo la riapertura

Coda e posizione del brano si salvano nel `localStorage` (voce `player`), con lo stesso sistema di preferiti e recenti:

```js
const savedPlayer = loadState('player');
const hasSavedPlayer =
	Array.isArray(savedPlayer?.queue) &&
	Number.isInteger(savedPlayer.currentIndex) &&
	savedPlayer.currentIndex >= 0 &&
	savedPlayer.currentIndex < savedPlayer.queue.length;

// in preloadedState
player: hasSavedPlayer
	? { queue: savedPlayer.queue, currentIndex: savedPlayer.currentIndex, isPlaying: false }
	: { queue: [], currentIndex: -1, isPlaying: false },
```

- Riaprendo l'app il player mostra l'ultimo brano con la sua coda: Precedente e Successivo funzionano come prima.
- Il brano riparte **in pausa**: il browser blocca l'audio che parte da solo senza un clic dell'utente.
- `isPlaying` non si salva: in `store.subscribe` si confrontano solo `queue` e `currentIndex`, così play e pausa non riscrivono il `localStorage`.
- Se i dati salvati sono rovinati (indice fuori dalla coda, coda che non è un array) il player riparte vuoto.
- Limite: i link `preview` di Deezer possono scadere dopo qualche ora; in quel caso il brano salvato si vede ma non parte.

---

## 🎤 Artista e 💿 Album — RTK Query

```js
export const deezerApi = createApi({
	reducerPath: 'deezerApi',
	baseQuery: fetchBaseQuery({ baseUrl: 'https://striveschool-api.herokuapp.com/api/deezer/' }),
	endpoints: (builder) => ({
		getArtistSongs: builder.query({
			query: (artistName) => `search?q=${encodeURIComponent(artistName)}`,
			transformResponse: (response, meta, artistName) =>
				response.data.filter((song) => song.artist.name.toLowerCase() === artistName.toLowerCase()),
		}),
		getAlbum: builder.query({
			query: (albumId) => `album/${albumId}`,
		}),
	}),
});
```

- RTK Query crea gli hook (`useGetArtistSongsQuery`, `useGetAlbumQuery`) con `data`, `isFetching` ed `error`, e tiene i risultati in cache: tornando su un artista già visto non riparte la richiesta.
- La rotta usa il **nome** dell'artista, come chiede la consegna. La ricerca per nome restituisce anche brani di altri artisti: `transformResponse` tiene solo quelli con lo stesso nome. Se non ne resta nessuno, la pagina lo dice.
- Per un album che non esiste l'API risponde 200 con `{ error: ... }` al posto dei dati: la pagina Album lo controlla e mostra «Album non trovato».
- Nello store: il reducer in `[deezerApi.reducerPath]` e il middleware con `getDefaultMiddleware().concat(deezerApi.middleware)`.

Nelle card, il nome dell'artista porta a `/artista/:nome` e il titolo dell'album a `/album/:id`; nel player il nome dell'artista è un link.

---

## ❤️ Preferiti

- Conteggio e durata totale sono **valori derivati**: si calcolano dalla lista (`length` e `reduce`), non si salvano nello stato.
- «Riproduci tutti» fa `playQueue` con tutta la lista e indice 0.
- «Svuota» chiede conferma con `window.confirm` e fa `clearLiked`; il `localStorage` si aggiorna da solo tramite `store.subscribe`.

---

## 🌗 Tema chiaro/scuro — Context

```jsx
const ThemeProvider = ({ children }) => {
	const [theme, setTheme] = useState(() => (loadState('theme') === 'light' ? 'light' : 'dark'));

	useEffect(() => {
		document.documentElement.setAttribute('data-bs-theme', theme);
		saveState('theme', theme);
	}, [theme]);
	// ...
};
```

- Il tema non serve a Redux: è un dato di interfaccia letto da pochi componenti, quindi basta un Context.
- Lo stato iniziale si legge dal `localStorage` nella funzione di `useState`: il tema salvato è applicato già all'apertura.
- Bootstrap 5.3 cambia tutti i colori in base all'attributo `data-bs-theme` sul tag `<html>`. Per questo i colori fissi (`bg-black`, `bg-dark`, `text-white`) sono diventati classi che seguono il tema: `bg-body`, `bg-body-tertiary`, `bg-body-secondary`, `text-body`.
- `ThemeContext`, `ThemeProvider` e `useTheme` sono in tre file separati: un file che esporta un componente esporta solo componenti (regola di oxlint per l'aggiornamento a caldo di Vite).

Nel `localStorage` ora ci sono quattro voci: `liked`, `recent`, `theme` e `player`.

---

## ✅ Riepilogo requisiti — versione avanzata ed extra

**Player**

- ✅ Copertina, titolo, artista, durata e barra di avanzamento.
- ✅ Play/pausa, Precedente e Successivo nella coda.
- ✅ Alla fine di un brano parte da solo quello dopo.
- ✅ Slider del volume e ripeti.

**Ascoltati di recente**

- ✅ Con `extraReducers`: la stessa action `playQueue` aggiorna `player` e `recent`.
- ✅ La lista resta dopo il refresh (voce `recent`).

**Pagina Artista**

- ✅ Il nome dell'artista nelle card è un link a `/artista/:nome`.
- ✅ I brani arrivano con RTK Query; se non ce ne sono la pagina lo dice.

**Test**

- ❌ Non fatti.

**Extra**

- ✅ Riproduzione casuale.
- ✅ Pagina Album con dettagli e brani.
- ✅ Tema chiaro/scuro con un Context, salvato nel `localStorage` e applicato all'apertura.
- ✅ Il player ricorda l'ultimo brano ascoltato anche dopo aver chiuso l'app.
- ✅ Card «Scopri nuova musica» e card natalizia «È Natale!» nella sidebar.
- ❌ TypeScript: il progetto è in JavaScript.
- ❌ Test completi.

---

## 🎲 Sezioni casuali della Home

Le tre sezioni cercano il genere («rock», «pop», «hip hop») e mostrano **6 brani pescati a caso** fra i 25 restituiti dall'API: a ogni visita della Home i brani cambiano.

```js
export const fetchHomeSection = createAsyncThunk('home/fetchHomeSection', async (query, { signal }) => {
	const songs = await fetchSongs(query, signal);
	return pickRandomSongs(songs, SONGS_PER_SECTION);
});
```

- Il sorteggio sta nel **thunk** e non nel reducer: un reducer deve essere puro (stesso stato e stessa action danno sempre lo stesso risultato), mentre `Math.random` dà ogni volta un numero diverso.
- `pickRandomSongs` lavora su una copia dell'array: con `splice` toglie il brano pescato dalla copia, così non può uscire due volte, e salta i brani con lo stesso `id` che l'API a volte restituisce doppi (eviterebbero `key` duplicate nella griglia).
- Il proxy di Deezer non ha un filtro per genere: la ricerca della parola «rock» porta anche qualche brano che contiene la parola nel titolo (per esempio «Rockin' Around The Christmas Tree»).

---

## ⬅️ Torna indietro

In cima al contenuto di ogni pagina c'è una freccia, come in Spotify: `BackButton` sta nel `Layout`, sopra l'`<Outlet />`, quindi compare su tutte le pagine senza ripeterlo.

```jsx
const BackButton = () => {
	const navigate = useNavigate();
	const location = useLocation();
	const canGoBack = location.key !== 'default';

	return (
		<Button onClick={() => navigate(-1)} disabled={!canGoBack} aria-label='Torna indietro'>
			<FaChevronLeft />
		</Button>
	);
};
```

- `navigate(-1)` di React Router torna alla pagina precedente della cronologia, come la freccia del browser.
- `location.key` vale `'default'` sulla prima pagina aperta nell'app: lì il pulsante è disattivato, perché tornare indietro porterebbe fuori dall'app (per esempio al sito da cui si è arrivati).

---

## 🎄 Palette e card della sidebar

### `global.css`

Il foglio definisce la palette «Modern Midnight» in due versioni, sotto `[data-bs-theme='dark']` e `[data-bs-theme='light']`, con variabili proprie (`--app-bg`, `--app-surface`, `--app-accent`…). Le variabili di Bootstrap (`--bs-body-bg`, `--bs-tertiary-bg`, `--bs-success-rgb`…) riprendono quei valori: così le classi già usate nei componenti (`bg-body`, `bg-body-tertiary`, `text-success`) cambiano colore da sole con il tema. I pulsanti `btn-success` hanno i colori scritti nelle loro variabili e vanno sovrascritti a parte.

### Scopri nuova musica

La card pesca un genere a caso da `DISCOVER_GENRES` e un brano a caso fra quelli restituiti da `useGetSongsQuery`. Il sorteggio sta in uno `useState`: se fosse calcolato a ogni render il brano cambierebbe da solo. Il pulsante shuffle fa un nuovo sorteggio.

Nel tema chiaro la card bianca si confondeva con lo sfondo quasi bianco: ha un bordo sottile (`--app-border`) solo in quel tema.

```css
[data-bs-theme='light'] .discover-card {
	border: 1px solid var(--app-border);
}
```

### È Natale!

L'API non ha una sezione natalizia, ma la ricerca `christmas` restituisce i classici delle feste (Wham!, Mariah Carey, Michael Bublé…), tutti con l'anteprima.

- La card usa `useGetSongsQuery('christmas')`, quindi la cache di RTK Query: la richiesta parte una volta sola.
- I doppioni (stesso titolo e stesso artista) vengono tolti e si tengono i primi 5 brani.
- Un clic su un brano fa `playQueue` con la lista natalizia: Successivo nel player passa alla canzone di Natale dopo. Sul brano già nel player fa play/pausa.
- Il pulsante bianco in alto (`PlayButton` con indice 0) fa partire la lista dall'inizio.
- Lo sfondo è un gradiente rosso e verde con testo bianco, uguale nei due temi (classi `christmas-card`, `christmas-song`, `christmas-play` in `global.css`).
