import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchHomeSection, selectHomeSection } from '../redux/homeSlice';
import SongsSection from './SongsSection';

// Nella Home mostriamo solo i primi brani di ogni sezione
const SONGS_PER_SECTION = 6;

const HomeSection = ({ title, query }) => {
	const section = useSelector((state) => selectHomeSection(state, query));
	const dispatch = useDispatch();

	useEffect(() => {
		const promise = dispatch(fetchHomeSection(query));
		return () => promise.abort();
	}, [dispatch, query]);

	// Prima del primo dispatch la sezione non esiste ancora: la trattiamo come in caricamento
	if (!section) {
		return <SongsSection title={title} songs={[]} isLoading fetchError={null} />;
	}

	return (
		<SongsSection
			title={title}
			songs={section.songs.slice(0, SONGS_PER_SECTION)}
			isLoading={section.isLoading}
			fetchError={section.fetchError}
			emptyMessage='Nessun brano in questa sezione.'
		/>
	);
};

export default HomeSection;
