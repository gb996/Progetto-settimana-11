import { Button } from 'react-bootstrap';
import { useLocation, useNavigate } from 'react-router';
import { FaChevronLeft } from 'react-icons/fa';

const BackButton = () => {
	const navigate = useNavigate();
	const location = useLocation();
	// key vale 'default' sulla prima pagina aperta: prima non c'è niente dell'app a cui tornare
	const canGoBack = location.key !== 'default';

	return (
		<Button
			variant='secondary'
			className='rounded-circle d-flex align-items-center justify-content-center p-2 mb-3'
			onClick={() => navigate(-1)}
			disabled={!canGoBack}
			aria-label='Torna indietro'
		>
			<FaChevronLeft />
		</Button>
	);
};

export default BackButton;
