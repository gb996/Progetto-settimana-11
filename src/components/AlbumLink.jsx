import { Link } from 'react-router';

const AlbumLink = ({ album }) => {
	return (
		<Link to={`/album/${album.id}`} className='link-secondary link-underline-opacity-0 link-underline-opacity-100-hover'>
			{album.title}
		</Link>
	);
};

export default AlbumLink;
