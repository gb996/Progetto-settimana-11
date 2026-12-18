import { Col, Row } from 'react-bootstrap';
import SongCard from './SongCard';

const SongGrid = ({ songs }) => {
	return (
		<Row xs={2} sm={3} lg={4} xxl={6} className='g-3'>
			{/* Ogni card riceve tutta la lista e la sua posizione: servono per la coda del player */}
			{songs.map((song, index) => (
				<Col key={song.id}>
					<SongCard songs={songs} index={index} />
				</Col>
			))}
		</Row>
	);
};

export default SongGrid;
