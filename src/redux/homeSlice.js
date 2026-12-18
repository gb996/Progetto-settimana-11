import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { fetchSongs } from '../api/deezer';

export const fetchHomeSection = createAsyncThunk('home/fetchHomeSection', (query, { signal }) => fetchSongs(query, signal));

// Una voce per sezione, con la query come chiave: { queen: { songs, isLoading, fetchError } }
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
