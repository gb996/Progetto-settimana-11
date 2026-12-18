import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useSearchParams } from 'react-router';
import { searchSongs, selectSearch } from '../redux/searchSlice';
import SongsSection from '../components/SongsSection';

const SearchResults = () => {
	const [searchParams] = useSearchParams();
	const query = searchParams.get('q') ?? '';
	const { songs, isLoading, fetchError } = useSelector(selectSearch);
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

	return (
		<SongsSection
			title={`Risultati per "${query}"`}
			songs={songs}
			isLoading={isLoading}
			fetchError={fetchError}
			emptyMessage='Nessun brano trovato. Prova con un altro nome.'
		/>
	);
};

export default SearchResults;
