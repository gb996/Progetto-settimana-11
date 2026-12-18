import { Link } from 'react-router';

// encodeURIComponent: nomi come "AC/DC" contengono caratteri speciali per l'indirizzo
const ArtistLink = ({ name }) => {
	return (
		<Link
			to={`/artista/${encodeURIComponent(name)}`}
			className='link-secondary link-underline-opacity-0 link-underline-opacity-100-hover'
		>
			{name}
		</Link>
	);
};

export default ArtistLink;
