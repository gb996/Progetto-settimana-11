import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchHomeSection, selectHomeSection } from '../redux/homeSlice';
import SongsSection from './SongsSection';

const HomeSection = ({ title, query }) => {
	const section = useSelector((state) => selectHomeSection(state, query));
	const dispatch = useDispatch();

	// A ogni visita della Home la sezione si ricarica e i brani sorteggiati cambiano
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
			songs={section.songs}
			isLoading={section.isLoading}
			fetchError={section.fetchError}
			emptyMessage='Nessun brano in questa sezione.'
		/>
	);
};

export default HomeSection;
