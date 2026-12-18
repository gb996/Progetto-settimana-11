import { Col, Row } from 'react-bootstrap';
import SongCard from './SongCard';

const SongGrid = ({ songs }) => {
	return (
		<Row xs={2} sm={3} lg={4} xxl={6} className='g-3'>
			{songs.map((song) => (
				<Col key={song.id}>
					<SongCard song={song} />
				</Col>
			))}
		</Row>
	);
};

export default SongGrid;
