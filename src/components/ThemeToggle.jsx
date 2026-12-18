import { Button } from 'react-bootstrap';
import { FaMoon, FaSun } from 'react-icons/fa';
import useTheme from '../hooks/useTheme';

const ThemeToggle = () => {
	const { theme, toggleTheme } = useTheme();

	return (
		<Button
			variant='link'
			className='text-body p-0 fs-5'
			onClick={toggleTheme}
			aria-label={theme === 'dark' ? 'Passa al tema chiaro' : 'Passa al tema scuro'}
		>
			{theme === 'dark' ? <FaSun /> : <FaMoon />}
		</Button>
	);
};

export default ThemeToggle;
