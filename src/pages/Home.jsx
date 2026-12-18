import { HOME_SECTIONS } from '../utils/homeSections';
import HomeSection from '../components/HomeSection';
import RecentSection from '../components/RecentSection';

const Home = () => {
	return (
		<>
			<h1 className='fw-bold mb-4'>La musica per TE!</h1>
			<RecentSection />
			{HOME_SECTIONS.map((section) => (
				<HomeSection key={section.query} title={section.title} query={section.query} />
			))}
		</>
	);
};

export default Home;
