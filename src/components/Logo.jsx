import { Link } from 'react-router';
// Vite trasforma l'import in un indirizzo valido anche dopo la build
import logo from '../assets/logo-natale.png';

const Logo = () => {
	return (
		<Link to='/' className='d-flex align-items-center gap-2 text-body text-decoration-none fs-4 fw-bold'>
			<img src={logo} alt='' width={40} height={40} />
			Spotify
		</Link>
	);
};

export default Logo;
