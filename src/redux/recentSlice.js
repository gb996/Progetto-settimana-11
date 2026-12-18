import { createSlice } from '@reduxjs/toolkit';
import { playQueue } from './playerSlice';

const MAX_RECENT = 6;

const initialState = {
	songs: [],
};

const recentSlice = createSlice({
	name: 'recent',
	initialState,
	reducers: {},
	// Nessuna action propria: ascolta playQueue, che appartiene al playerSlice
	extraReducers: (builder) => {
		builder.addCase(playQueue, (state, action) => {
			const { songs, index } = action.payload;
			const song = songs[index];
			// Il brano va in cima; se c'era già lo togliamo dalla vecchia posizione
			const others = state.songs.filter((recentSong) => recentSong.id !== song.id);
			state.songs = [song, ...others].slice(0, MAX_RECENT);
		});
	},
});

export const selectRecentSongs = (state) => state.recent.songs;

export default recentSlice.reducer;
