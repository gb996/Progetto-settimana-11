import { configureStore } from '@reduxjs/toolkit';
import likedReducer from './likedSlice';
import searchReducer from './searchSlice';
import homeReducer from './homeSlice';

const store = configureStore({
	reducer: {
		liked: likedReducer,
		search: searchReducer,
		home: homeReducer,
	},
});

export default store;
