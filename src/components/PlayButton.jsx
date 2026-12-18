import { Button } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { FaPause, FaPlay } from 'react-icons/fa';
import { playQueue, selectCurrentSong, selectPlayer, togglePlay } from '../redux/playerSlice';

// songs è la lista in cui si trova il brano: diventa la coda del player
const PlayButton = ({ songs, index, className }) => {
	const currentSong = useSelector(selectCurrentSong);
	const { isPlaying } = useSelector(selectPlayer);
	const dispatch = useDispatch();

	const song = songs[index];
	const isCurrent = currentSong?.id === song.id;

	const handleClick = () => {
		// Sul brano già nel player fa play/pausa, su un altro brano fa partire la coda
		if (isCurrent) {
			dispatch(togglePlay());
		} else {
			dispatch(playQueue({ songs, index }));
		}
	};

	return (
		<Button
			variant='success'
			className={`rounded-circle d-flex align-items-center justify-content-center p-3 shadow ${className}`}
			onClick={handleClick}
			aria-label={isCurrent && isPlaying ? 'Pausa' : 'Riproduci'}
		>
			{isCurrent && isPlaying ? <FaPause /> : <FaPlay />}
		</Button>
	);
};

export default PlayButton;
