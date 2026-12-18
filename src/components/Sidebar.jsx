import { Nav } from 'react-bootstrap';
import { Link, NavLink } from 'react-router';
import { FaHeart, FaHome, FaSpotify } from 'react-icons/fa';
import SearchForm from './SearchForm';

const Sidebar = () => {
	return (
		<aside className='sticky-top d-flex flex-column gap-2'>
			<div className='bg-dark rounded-3 p-3'>
				<Link to='/' className='d-flex align-items-center gap-2 text-white text-decoration-none fs-4 fw-bold mb-3'>
					<FaSpotify className='text-success' />
					Spotify Clone
				</Link>
				{/* NavLink aggiunge da solo la classe active alla voce della pagina aperta */}
				<Nav className='flex-column'>
					<Nav.Link as={NavLink} to='/' end className='d-flex align-items-center gap-3 px-0 fw-bold'>
						<FaHome /> Home
					</Nav.Link>
					<Nav.Link as={NavLink} to='/preferiti' className='d-flex align-items-center gap-3 px-0 fw-bold'>
						<FaHeart /> Preferiti
					</Nav.Link>
				</Nav>
			</div>
			<div className='bg-dark rounded-3 p-3'>
				<SearchForm />
			</div>
		</aside>
	);
};

export default Sidebar;
