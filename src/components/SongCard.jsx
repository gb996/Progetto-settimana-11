import { Card } from 'react-bootstrap';
import LikeButton from './LikeButton';
import PlayButton from './PlayButton';
import ArtistLink from './ArtistLink';
import AlbumLink from './AlbumLink';
import { formatDuration } from '../utils/songs';

const SongCard = ({ songs, index }) => {
	const song = songs[index];

	return (
		<Card className='h-100 bg-body-secondary'>
			<div className='p-2 position-relative'>
				<img src={song.album.cover_medium} alt={song.album.title} className='img-fluid rounded' />
				<PlayButton songs={songs} index={index} className='position-absolute bottom-0 end-0 m-3' />
			</div>
			<Card.Body className='d-flex justify-content-between align-items-start gap-2 p-2 pt-0'>
				{/* overflow-hidden serve a far funzionare text-truncate dentro il flex */}
				<div className='overflow-hidden'>
					<Card.Title className='fs-6 text-truncate mb-1' title={song.title}>
						{song.title}
					</Card.Title>
					<div className='small text-truncate'>
						<ArtistLink name={song.artist.name} />
					</div>
					<div className='small text-secondary text-truncate'>
						<AlbumLink album={song.album} /> - {formatDuration(song.duration)}
					</div>
				</div>
				<LikeButton song={song} />
			</Card.Body>
		</Card>
	);
};

export default SongCard;
