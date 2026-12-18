import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

// RTK Query: crea da solo gli hook, la cache e gli stati di caricamento ed errore
export const deezerApi = createApi({
	reducerPath: 'deezerApi',
	baseQuery: fetchBaseQuery({ baseUrl: 'https://striveschool-api.herokuapp.com/api/deezer/' }),
	endpoints: (builder) => ({
		getArtistSongs: builder.query({
			query: (artistName) => `search?q=${encodeURIComponent(artistName)}`,
			// La ricerca restituisce anche brani di altri artisti: teniamo solo i suoi
			transformResponse: (response, meta, artistName) =>
				response.data.filter((song) => song.artist.name.toLowerCase() === artistName.toLowerCase()),
		}),
		// Ricerca semplice, usata dalla card "Scopri nuova musica"
		getSongs: builder.query({
			query: (text) => `search?q=${encodeURIComponent(text)}`,
			transformResponse: (response) => response.data,
		}),
		getAlbum: builder.query({
			query: (albumId) => `album/${albumId}`,
		}),
	}),
});

export const { useGetArtistSongsQuery, useGetSongsQuery, useGetAlbumQuery } = deezerApi;
