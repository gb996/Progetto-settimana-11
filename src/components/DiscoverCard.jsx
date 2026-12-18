import { useState } from 'react';
import { Button, Spinner } from 'react-bootstrap';
import { FaRandom } from 'react-icons/fa';
import { useGetSongsQuery } from '../redux/deezerApi';
import { DISCOVER_GENRES } from '../utils/discoverGenres';
import ArtistLink from './ArtistLink';
import LikeButton from './LikeButton';
import PlayButton from './PlayButton';

// Un genere e un numero fra 0 e 1, sorteggiati insieme
const drawPick = () => ({
	genre: DISCOVER_GENRES[Math.floor(Math.random() * DISCOVER_GENRES.length)],
	random: Math.random(),
});

const DiscoverCard = () => {
	// Il sorteggio sta nello stato: se fosse calcolato a ogni render, il brano cambierebbe da solo
	const [pick, setPick] = useState(drawPick);
	const { data: songs = [], isFetching, error } = useGetSongsQuery(pick.genre);

	// Dal numero casuale si ricava la posizione del brano nella lista
	const index = Math.floor(pick.random * songs.length);
	const song = songs[index];

	return (
		<div className='discover-card bg-body-tertiary rounded-3 p-3'>
			<div className='d-flex justify-content-between align-items-center mb-3'>
				<h2 className='h6 fw-bold mb-0'>Scopri nuova musica</h2>
				<Button
					variant='link'
					className='text-body p-0'
					onClick={() => setPick(drawPick())}
					disabled={isFetching}
					aria-label='Un altro brano'
					title='Un altro brano'
				>
					<FaRandom />
				</Button>
			</div>

			{isFetching && <Spinner animation='border' variant='info' size='sm' />}
			{!isFetching && error && <p className='small text-secondary mb-0'>Brano non disponibile, riprova.</p>}
			{!isFetching && !error && !song && <p className='small text-secondary mb-0'>Nessun brano trovato, riprova.</p>}

			{!isFetching && song && (
				<>
					<div className='position-relative mb-2'>
						<img src={song.album.cover_medium} alt={song.album.title} className='img-fluid rounded' />
						<PlayButton songs={songs} index={index} className='position-absolute bottom-0 end-0 m-2' />
					</div>
					<div className='d-flex justify-content-between align-items-start gap-2'>
						<div className='overflow-hidden'>
							<div className='fw-bold text-truncate' title={song.title}>
								{song.title}
							</div>
							<div className='small text-truncate'>
								<ArtistLink name={song.artist.name} />
							</div>
							<div className='small text-secondary text-capitalize'>{pick.genre}</div>
						</div>
						<LikeButton song={song} />
					</div>
				</>
			)}
		</div>
	);
};

export default DiscoverCard;
