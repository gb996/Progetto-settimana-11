import { Spinner } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { FaPause, FaPlay, FaSnowflake } from 'react-icons/fa';
import { useGetSongsQuery } from '../redux/deezerApi';
import { playQueue, selectCurrentSong, selectPlayer, togglePlay } from '../redux/playerSlice';
import PlayButton from './PlayButton';

// Quanti brani natalizi mostrare nella card
const MAX_SONGS = 5;

const ChristmasCard = () => {
	// L'API non ha una sezione natalizia: la ricerca "christmas" restituisce i classici delle feste
	const { data = [], isLoading, error } = useGetSongsQuery('christmas');
	const currentSong = useSelector(selectCurrentSong);
	const { isPlaying } = useSelector(selectPlayer);
	const dispatch = useDispatch();

	// La ricerca contiene doppioni (stesso titolo e artista): teniamo il primo
	const songs = data
		.filter(
			(song, i) =>
				data.findIndex((other) => other.title === song.title && other.artist.name === song.artist.name) === i,
		)
		.slice(0, MAX_SONGS);

	const handleClick = (index) => {
		// Sul brano già nel player fa play/pausa, su un altro fa partire la coda natalizia
		if (currentSong?.id === songs[index].id) {
			dispatch(togglePlay());
		} else {
			dispatch(playQueue({ songs, index }));
		}
	};

	return (
		<div className='christmas-card rounded-3 p-3'>
			<div className='d-flex justify-content-between align-items-center mb-3'>
				<h2 className='h5 fw-bold mb-0 d-flex align-items-center gap-2'>
					<FaSnowflake aria-hidden='true' /> È Natale!
				</h2>
				{songs.length > 0 && <PlayButton songs={songs} index={0} className='christmas-play' />}
			</div>

			{isLoading && <Spinner animation='border' size='sm' />}
			{error && <p className='small mb-0'>Canzoni di Natale non disponibili, riprova più tardi.</p>}

			<ul className='list-unstyled mb-0 d-flex flex-column gap-2'>
				{songs.map((song, index) => {
					const isCurrent = currentSong?.id === song.id;
					return (
						<li key={song.id}>
							<button
								type='button'
								className='christmas-song d-flex align-items-center gap-2 w-100 text-start rounded-2 p-1'
								onClick={() => handleClick(index)}
								aria-label={`${isCurrent && isPlaying ? 'Pausa' : 'Riproduci'} ${song.title}`}
							>
								<img src={song.album.cover_small} alt='' width={40} height={40} className='rounded' />
								<span className='overflow-hidden flex-grow-1'>
									<span className='d-block fw-semibold small text-truncate'>{song.title}</span>
									<span className='d-block small text-truncate opacity-75'>{song.artist.name}</span>
								</span>
								<span className='small px-1' aria-hidden='true'>
									{isCurrent && isPlaying ? <FaPause /> : <FaPlay />}
								</span>
							</button>
						</li>
					);
				})}
			</ul>
		</div>
	);
};

export default ChristmasCard;
