import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { fetchSongs } from '../api/deezer';
import { pickRandomSongs } from '../utils/songs';

const SONGS_PER_SECTION = 6;

// Il sorteggio sta nel thunk e non nel reducer: un reducer deve essere puro, Math.random no
export const fetchHomeSection = createAsyncThunk('home/fetchHomeSection', async (query, { signal }) => {
	const songs = await fetchSongs(query, signal);
	return pickRandomSongs(songs, SONGS_PER_SECTION);
});

// Una voce per sezione, con la query come chiave: { rock: { songs, isLoading, fetchError } }
const initialState = {};

const homeSlice = createSlice({
	name: 'home',
	initialState,
	reducers: {},
	extraReducers: (builder) => {
		builder
			.addCase(fetchHomeSection.pending, (state, action) => {
				// action.meta.arg è la query passata al thunk
				state[action.meta.arg] = { songs: [], isLoading: true, fetchError: null };
			})
			.addCase(fetchHomeSection.fulfilled, (state, action) => {
				state[action.meta.arg].songs = action.payload;
				state[action.meta.arg].isLoading = false;
			})
			.addCase(fetchHomeSection.rejected, (state, action) => {
				if (action.meta.aborted) return;
				state[action.meta.arg].isLoading = false;
				state[action.meta.arg].fetchError = action.error.message;
			});
	},
});

export const selectHomeSection = (state, query) => state.home[query];

export default homeSlice.reducer;
