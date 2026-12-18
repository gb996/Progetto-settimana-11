import { Button } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { FaPlay, FaTrash } from 'react-icons/fa';
import { clearLiked, selectLikedSongs } from '../redux/likedSlice';
import { playQueue } from '../redux/playerSlice';
import { formatTotalDuration } from '../utils/songs';
import PageHeader from '../components/PageHeader';
import SongsSection from '../components/SongsSection';

const Liked = () => {
	const likedSongs = useSelector(selectLikedSongs);
	const dispatch = useDispatch();

	// Valori derivati: si calcolano dalla lista, non si salvano nello stato
	const count = likedSongs.length;
	const totalSeconds = likedSongs.reduce((total, song) => total + song.duration, 0);

	const handleClear = () => {
		if (window.confirm('Vuoi togliere tutti i brani dai preferiti?')) {
			dispatch(clearLiked());
		}
	};

	return (
		<>
			<PageHeader
				label='Playlist'
				title='Preferiti'
				details={count > 0 && `${count} ${count === 1 ? 'brano' : 'brani'} - ${formatTotalDuration(totalSeconds)}`}
			>
				{count > 0 && (
					<div className='d-flex gap-2'>
						<Button
							variant='success'
							className='rounded-pill px-4 fw-bold d-flex align-items-center gap-2'
							onClick={() => dispatch(playQueue({ songs: likedSongs, index: 0 }))}
						>
							<FaPlay /> Riproduci tutti
						</Button>
						<Button
							variant='outline-secondary'
							className='rounded-pill px-4 d-flex align-items-center gap-2'
							onClick={handleClear}
						>
							<FaTrash /> Svuota
						</Button>
					</div>
				)}
			</PageHeader>
			<SongsSection
				title='Brani'
				songs={likedSongs}
				isLoading={false}
				fetchError={null}
				emptyMessage='Non hai ancora preferiti: tocca il cuore su un brano per aggiungerlo.'
			/>
		</>
	);
};

export default Liked;
