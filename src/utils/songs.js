// Da secondi a "3:05"; arrotonda per difetto perché l'audio dà anche i decimali
export const formatDuration = (seconds) => {
	const totalSeconds = Math.floor(seconds);
	const minutes = Math.floor(totalSeconds / 60);
	const rest = String(totalSeconds % 60).padStart(2, '0');
	return `${minutes}:${rest}`;
};

export const SORT_OPTIONS = [
	{ value: 'relevance', label: 'Rilevanza' },
	{ value: 'title', label: 'Titolo (A-Z)' },
	{ value: 'duration', label: 'Durata' },
];

// toSorted restituisce un array nuovo: l'array dello store non viene toccato
export const sortSongs = (songs, sortBy) => {
	if (sortBy === 'title') return songs.toSorted((a, b) => a.title.localeCompare(b.title));
	if (sortBy === 'duration') return songs.toSorted((a, b) => a.duration - b.duration);
	// Rilevanza: l'ordine in cui li restituisce l'API
	return songs;
};

// Durata di una lista: "1 h 5 min" oppure "28 min 39 s"
export const formatTotalDuration = (seconds) => {
	const hours = Math.floor(seconds / 3600);
	const minutes = Math.floor((seconds % 3600) / 60);
	if (hours > 0) return `${hours} h ${minutes} min`;
	return `${minutes} min ${seconds % 60} s`;
};

// Un indice a caso della coda, diverso da quello attuale (per lo shuffle)
export const getRandomIndex = (length, currentIndex) => {
	let index = currentIndex;
	while (index === currentIndex) {
		index = Math.floor(Math.random() * length);
	}
	return index;
};

// Pesca a caso fino a count brani diversi, senza modificare l'array di partenza
export const pickRandomSongs = (songs, count) => {
	const remaining = [...songs];
	const picked = [];
	while (picked.length < count && remaining.length > 0) {
		const index = Math.floor(Math.random() * remaining.length);
		// splice toglie il brano dalla copia, così non può uscire due volte
		const [song] = remaining.splice(index, 1);
		// L'API a volte restituisce lo stesso brano due volte: lo saltiamo
		if (!picked.some((pickedSong) => pickedSong.id === song.id)) {
			picked.push(song);
		}
	}
	return picked;
};
