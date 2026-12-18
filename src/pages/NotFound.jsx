import { Button } from 'react-bootstrap';
import { Link, useLocation } from 'react-router';

const NotFound = () => {
	const location = useLocation();

	return (
		<div className='text-center py-5'>
			<h1 className='display-1 fw-bold text-success'>404</h1>
			<p className='fs-5'>Pagina non trovata</p>
			<p className='text-secondary'>
				L'indirizzo <code>{location.pathname}</code> non esiste.
			</p>
			<Button as={Link} to='/' variant='success' className='rounded-pill px-4 fw-bold'>
				Torna alla Home
			</Button>
		</div>
	);
};

export default NotFound;
