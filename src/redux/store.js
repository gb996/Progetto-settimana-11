import { configureStore } from '@reduxjs/toolkit';
import likedReducer from './likedSlice';
import searchReducer from './searchSlice';
import homeReducer from './homeSlice';
import playerReducer from './playerSlice';
import recentReducer from './recentSlice';
import { deezerApi } from './deezerApi';
import { loadState, saveState } from '../utils/localStorage';

const savedLiked = loadState('liked');
const savedRecent = loadState('recent');
const savedPlayer = loadState('player');
// Il player riparte dall'ultimo brano ascoltato, ma in pausa: il browser blocca l'autoplay senza un clic
const hasSavedPlayer =
	Array.isArray(savedPlayer?.queue) &&
	Number.isInteger(savedPlayer.currentIndex) &&
	savedPlayer.currentIndex >= 0 &&
	savedPlayer.currentIndex < savedPlayer.queue.length;

const store = configureStore({
	reducer: {
		liked: likedReducer,
		search: searchReducer,
		home: homeReducer,
		player: playerReducer,
		recent: recentReducer,
		[deezerApi.reducerPath]: deezerApi.reducer,
	},
	// Il middleware di RTK Query gestisce cache e richieste
	middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(deezerApi.middleware),
	// I dati salvati entrano nello store già alla creazione
	preloadedState: {
		liked: { songs: Array.isArray(savedLiked) ? savedLiked : [] },
		recent: { songs: Array.isArray(savedRecent) ? savedRecent : [] },
		player: hasSavedPlayer
			? { queue: savedPlayer.queue, currentIndex: savedPlayer.currentIndex, isPlaying: false }
			: { queue: [], currentIndex: -1, isPlaying: false },
	},
});

// subscribe scatta dopo ogni action: scriviamo solo le liste che sono cambiate
let lastLikedSongs = store.getState().liked.songs;
let lastRecentSongs = store.getState().recent.songs;
let lastPlayerQueue = store.getState().player.queue;
let lastPlayerIndex = store.getState().player.currentIndex;
store.subscribe(() => {
	const { liked, recent, player } = store.getState();
	if (liked.songs !== lastLikedSongs) {
		lastLikedSongs = liked.songs;
		saveState('liked', liked.songs);
	}
	if (recent.songs !== lastRecentSongs) {
		lastRecentSongs = recent.songs;
		saveState('recent', recent.songs);
	}
	// isPlaying non si salva: play/pausa non deve riscrivere il localStorage
	if (player.queue !== lastPlayerQueue || player.currentIndex !== lastPlayerIndex) {
		lastPlayerQueue = player.queue;
		lastPlayerIndex = player.currentIndex;
		saveState('player', { queue: player.queue, currentIndex: player.currentIndex });
	}
});

export default store;
