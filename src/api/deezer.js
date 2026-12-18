const BASE_URL = 'https://striveschool-api.herokuapp.com/api/deezer/';

// Cerca i brani che corrispondono al testo; signal permette di annullare la richiesta
export const fetchSongs = async (query, signal) => {
	const response = await fetch(`${BASE_URL}search?q=${encodeURIComponent(query)}`, { signal });
	if (!response.ok) {
		throw new Error(`Errore nel caricamento dei brani (${response.status})`);
	}
	const data = await response.json();
	return data.data;
};
