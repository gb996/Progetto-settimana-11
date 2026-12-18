import Logo from './Logo';
import MainNav from './MainNav';
import SearchForm from './SearchForm';
import ThemeToggle from './ThemeToggle';

// Sostituisce la sidebar sugli schermi stretti: d-lg-none la nasconde da 992 px in su
const TopBar = () => {
	return (
		<header className='d-lg-none sticky-top bg-body-tertiary rounded-3 p-3 mb-2'>
			<div className='d-flex justify-content-between align-items-center'>
				<Logo />
				<ThemeToggle />
			</div>
			<MainNav className='my-2' />
			<SearchForm />
		</header>
	);
};

export default TopBar;
