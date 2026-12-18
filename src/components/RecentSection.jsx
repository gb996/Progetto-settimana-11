import { useSelector } from 'react-redux';
import { selectRecentSongs } from '../redux/recentSlice';
import SongsSection from './SongsSection';

const RecentSection = () => {
	const recentSongs = useSelector(selectRecentSongs);

	// Finché non si è ascoltato niente la riga non compare
	if (recentSongs.length === 0) return null;

	return <SongsSection title='Ascoltati di recente' songs={recentSongs} isLoading={false} fetchError={null} />;
};

export default RecentSection;
