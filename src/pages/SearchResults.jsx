import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useSearchParams } from 'react-router';
import { searchSongs, selectSearch } from '../redux/searchSlice';
import { sortSongs } from '../utils/songs';
import SongsSection from '../components/SongsSection';
import SortSelect from '../components/SortSelect';

const SearchResults = () => {
	const [searchParams] = useSearchParams();
	const query = searchParams.get('q') ?? '';
	const { songs, isLoading, fetchError } = useSelector(selectSearch);
	const [sortBy, setSortBy] = useState('relevance');
	const dispatch = useDispatch();

	useEffect(() => {
		if (!query) return;
		const promise = dispatch(searchSongs(query));
		// Se q cambia prima della risposta, annulla la ricerca precedente
		return () => promise.abort();
	}, [dispatch, query]);

	if (!query) {
		return <p className='text-secondary'>Scrivi qualcosa nella ricerca per trovare dei brani.</p>;
	}

	// Valore calcolato a ogni render, non salvato nello stato
	const sortedSongs = sortSongs(songs, sortBy);

	return (
		<SongsSection
			title={`Risultati per "${query}"`}
			songs={sortedSongs}
			isLoading={isLoading}
			fetchError={fetchError}
			emptyMessage='Nessun brano trovato. Prova con un altro nome.'
		>
			{songs.length > 1 && <SortSelect value={sortBy} onChange={setSortBy} />}
		</SongsSection>
	);
};

export default SearchResults;
