import { Alert, Spinner } from 'react-bootstrap';
import SongGrid from './SongGrid';

// Titolo e brani, con i casi di caricamento, errore e lista vuota.
// children compare accanto al titolo (per esempio il select dell'ordinamento)
const SongsSection = ({ title, songs, isLoading, fetchError, emptyMessage, children }) => {
	return (
		<section className='mb-5'>
			<div className='d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3'>
				<h2 className='h4 fw-bold mb-0'>{title}</h2>
				{children}
			</div>
			{isLoading && <Spinner animation='border' variant='info' />}
			{fetchError && <Alert variant='danger'>{fetchError}</Alert>}
			{!isLoading && !fetchError && songs.length === 0 && <p className='text-secondary'>{emptyMessage}</p>}
			{songs.length > 0 && <SongGrid songs={songs} />}
		</section>
	);
};

export default SongsSection;
