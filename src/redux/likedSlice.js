import { createSlice } from '@reduxjs/toolkit';

const initialState = {
	songs: [],
};

const likedSlice = createSlice({
	name: 'liked',
	initialState,
	reducers: {
		// Salva il brano intero: la pagina Preferiti non deve richiederlo al server
		toggleLiked: (state, action) => {
			const song = action.payload;
			const index = state.songs.findIndex((likedSong) => likedSong.id === song.id);
			if (index === -1) {
				state.songs.push(song);
			} else {
				state.songs.splice(index, 1);
			}
		},
		clearLiked: (state) => {
			state.songs = [];
		},
	},
});

export const selectLikedSongs = (state) => state.liked.songs;
export const selectIsLiked = (state, songId) => state.liked.songs.some((song) => song.id === songId);

export const { toggleLiked, clearLiked } = likedSlice.actions;
export default likedSlice.reducer;
