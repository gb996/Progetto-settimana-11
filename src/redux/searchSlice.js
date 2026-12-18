import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { fetchSongs } from '../api/deezer';

// signal arriva da createAsyncThunk: si attiva quando chiamiamo promise.abort()
export const searchSongs = createAsyncThunk('search/searchSongs', (query, { signal }) => fetchSongs(query, signal));

const initialState = {
	songs: [],
	isLoading: false,
	fetchError: null,
};

const searchSlice = createSlice({
	name: 'search',
	initialState,
	reducers: {},
	extraReducers: (builder) => {
		builder
			.addCase(searchSongs.pending, (state) => {
				state.songs = [];
				state.isLoading = true;
				state.fetchError = null;
			})
			.addCase(searchSongs.fulfilled, (state, action) => {
				state.songs = action.payload;
				state.isLoading = false;
			})
			.addCase(searchSongs.rejected, (state, action) => {
				// Una ricerca annullata non è un errore da mostrare
				if (action.meta.aborted) return;
				state.isLoading = false;
				state.fetchError = action.error.message;
			});
	},
});

export const selectSearch = (state) => state.search;

export default searchSlice.reducer;
