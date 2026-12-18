import { useSelector } from 'react-redux';
import { selectLikedSongs } from '../redux/likedSlice';
import SongsSection from '../components/SongsSection';

const Liked = () => {
	const likedSongs = useSelector(selectLikedSongs);

	return (
		<SongsSection
			title='Preferiti'
			songs={likedSongs}
			isLoading={false}
			fetchError={null}
			emptyMessage='Non hai ancora preferiti: tocca il cuore su un brano per aggiungerlo.'
		/>
	);
};

export default Liked;
