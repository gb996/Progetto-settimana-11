import { Badge, Nav } from 'react-bootstrap';
import { NavLink } from 'react-router';
import { useSelector } from 'react-redux';
import { FaHeart, FaHome, FaSearch } from 'react-icons/fa';
import { selectLikedSongs } from '../redux/likedSlice';
import { selectSearch } from '../redux/searchSlice';

// Le voci di navigazione, usate sia nella sidebar sia nella barra in alto
const MainNav = ({ className }) => {
	const likedCount = useSelector(selectLikedSongs).length;
	const { query } = useSelector(selectSearch);
	// Il link ai risultati riapre l'ultima ricerca fatta, se c'è
	const searchLink = query ? `/search?q=${encodeURIComponent(query)}` : '/search';

	return (
		<Nav className={className}>
			{/* NavLink aggiunge da solo la classe active alla voce della pagina aperta */}
			<Nav.Link as={NavLink} to='/' end className='d-flex align-items-center gap-2 fw-bold'>
				<FaHome /> Home
			</Nav.Link>
			<Nav.Link as={NavLink} to='/preferiti' className='d-flex align-items-center gap-2 fw-bold'>
				<FaHeart /> Preferiti
				{likedCount > 0 && (
					<Badge pill bg='success'>
						{likedCount}
					</Badge>
				)}
			</Nav.Link>
			<Nav.Link as={NavLink} to={searchLink} className='d-flex align-items-center gap-2 fw-bold'>
				<FaSearch /> Risultati di ricerca
			</Nav.Link>
		</Nav>
	);
};

export default MainNav;
