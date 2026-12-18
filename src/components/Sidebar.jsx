import Logo from './Logo';
import MainNav from './MainNav';
import SearchForm from './SearchForm';
import ThemeToggle from './ThemeToggle';
import DiscoverCard from './DiscoverCard';
import ChristmasCard from './ChristmasCard';

const Sidebar = () => {
	return (
		<aside className='sticky-top d-flex flex-column gap-2'>
			<div className='bg-body-tertiary rounded-3 p-3'>
				<div className='d-flex justify-content-between align-items-center mb-3'>
					<Logo />
					<ThemeToggle />
				</div>
				<MainNav className='flex-column' />
			</div>
			<div className='bg-body-tertiary rounded-3 p-3'>
				<SearchForm />
			</div>
			<ChristmasCard />
			<DiscoverCard />
		</aside>
	);
};

export default Sidebar;
