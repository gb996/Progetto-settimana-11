import { createSlice } from '@reduxjs/toolkit';

const initialState = {
	queue: [],
	currentIndex: -1,
	isPlaying: false,
};

const playerSlice = createSlice({
	name: 'player',
	initialState,
	reducers: {
		// La coda è la lista da cui parte il brano: Precedente e Successivo si muovono lì dentro
		playQueue: (state, action) => {
			state.queue = action.payload.songs;
			state.currentIndex = action.payload.index;
			state.isPlaying = true;
		},
		togglePlay: (state) => {
			state.isPlaying = !state.isPlaying;
		},
		setIsPlaying: (state, action) => {
			state.isPlaying = action.payload;
		},
	},
});

export const selectPlayer = (state) => state.player;
// undefined finché non parte il primo brano (currentIndex vale -1)
export const selectCurrentSong = (state) => state.player.queue[state.player.currentIndex];

export const { playQueue, togglePlay, setIsPlaying } = playerSlice.actions;
export default playerSlice.reducer;
