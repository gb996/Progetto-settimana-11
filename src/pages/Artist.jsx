import { useParams } from 'react-router';
import { useGetArtistSongsQuery } from '../redux/deezerApi';
import PageHeader from '../components/PageHeader';
import SongsSection from '../components/SongsSection';

const Artist = () => {
	// useParams restituisce il nome già decodificato ("AC/DC", non "AC%2FDC")
	const { nome } = useParams();
	const { data: songs = [], isFetching, error } = useGetArtistSongsQuery(nome);

	return (
		<>
			<PageHeader
				image={songs[0]?.artist.picture_medium}
				imageClassName='rounded-circle'
				label='Artista'
				title={nome}
				details={songs.length > 0 && `${songs.length} brani`}
			/>
			<SongsSection
				title='Brani'
				songs={isFetching ? [] : songs}
				isLoading={isFetching}
				fetchError={error && `Errore nel caricamento dei brani (${error.status})`}
				emptyMessage={`Nessun brano trovato per ${nome}.`}
			/>
		</>
	);
};

export default Artist;
