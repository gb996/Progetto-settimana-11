import { Card } from 'react-bootstrap';
import LikeButton from './LikeButton';

const SongCard = ({ song }) => {
	return (
		<Card className='h-100 border-0 bg-body-tertiary'>
			<div className='p-2'>
				<img src={song.album.cover_medium} alt={song.album.title} className='img-fluid rounded' />
			</div>
			<Card.Body className='d-flex justify-content-between align-items-start gap-2 p-2 pt-0'>
				{/* overflow-hidden serve a far funzionare text-truncate dentro il flex */}
				<div className='overflow-hidden'>
					<Card.Title className='fs-6 text-truncate mb-1' title={song.title}>
						{song.title}
					</Card.Title>
					<Card.Text className='small text-secondary text-truncate'>{song.artist.name}</Card.Text>
				</div>
				<LikeButton song={song} />
			</Card.Body>
		</Card>
	);
};

export default SongCard;
