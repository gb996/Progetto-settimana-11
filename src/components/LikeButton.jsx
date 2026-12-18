import { Button } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { FaHeart, FaRegHeart } from 'react-icons/fa';
import { selectIsLiked, toggleLiked } from '../redux/likedSlice';

const LikeButton = ({ song }) => {
	const isLiked = useSelector((state) => selectIsLiked(state, song.id));
	const dispatch = useDispatch();

	return (
		<Button
			variant='link'
			className='p-0 text-success fs-5'
			onClick={() => dispatch(toggleLiked(song))}
			aria-label={isLiked ? 'Togli dai preferiti' : 'Aggiungi ai preferiti'}
		>
			{isLiked ? <FaHeart /> : <FaRegHeart />}
		</Button>
	);
};

export default LikeButton;
