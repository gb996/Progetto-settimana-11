import { Alert, Spinner } from 'react-bootstrap';
import SongGrid from './SongGrid';

// Titolo e brani, con i casi di caricamento, errore e lista vuota
const SongsSection = ({ title, songs, isLoading, fetchError, emptyMessage }) => {
	return (
		<section className='mb-5'>
			<h2 className='h4 fw-bold mb-3'>{title}</h2>
			{isLoading && <Spinner animation='border' variant='success' />}
			{fetchError && <Alert variant='danger'>{fetchError}</Alert>}
			{!isLoading && !fetchError && songs.length === 0 && <p className='text-secondary'>{emptyMessage}</p>}
			{songs.length > 0 && <SongGrid songs={songs} />}
		</section>
	);
};

export default SongsSection;
