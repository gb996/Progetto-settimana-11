import { Alert, Spinner } from 'react-bootstrap';
import { useParams } from 'react-router';
import { useGetAlbumQuery } from '../redux/deezerApi';
import { formatTotalDuration } from '../utils/songs';
import ArtistLink from '../components/ArtistLink';
import PageHeader from '../components/PageHeader';
import SongsSection from '../components/SongsSection';

const Album = () => {
	const { id } = useParams();
	const { data: album, isFetching, error } = useGetAlbumQuery(id);

	if (isFetching) return <Spinner animation='border' variant='info' />;

	if (error) {
		return <Alert variant='danger'>Errore nel caricamento dell'album ({error.status})</Alert>;
	}

	// Per un id inesistente l'API risponde 200 con un oggetto error al posto dei dati
	if (!album || album.error) {
		return <p className='text-secondary'>Album non trovato.</p>;
	}

	return (
		<>
			<PageHeader
				image={album.cover_medium}
				label='Album'
				title={album.title}
				details={
					<>
						<ArtistLink name={album.artist.name} /> - {album.release_date.slice(0, 4)} - {album.nb_tracks} brani,{' '}
						{formatTotalDuration(album.duration)}
					</>
				}
			/>
			<SongsSection
				title='Brani'
				songs={album.tracks.data}
				isLoading={false}
				fetchError={null}
				emptyMessage='Questo album non ha brani disponibili.'
			/>
		</>
	);
};

export default Album;
