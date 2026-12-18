import { Col, Container, Row } from 'react-bootstrap';
import { Outlet } from 'react-router';
import Sidebar from './Sidebar';
import TopBar from './TopBar';
import Player from './Player';
import BackButton from './BackButton';

const Layout = () => {
	return (
		<Container fluid className='bg-body min-vh-100 py-2'>
			<TopBar />
			<Row className='g-2'>
				{/* Sotto i 992 px (breakpoint lg) la sidebar sparisce e resta la TopBar */}
				<Col lg={3} xl={2} className='d-none d-lg-block'>
					<Sidebar />
				</Col>
				<Col lg={9} xl={10}>
					<main className='bg-body-tertiary rounded-3 p-4 min-vh-100'>
						<BackButton />
						<Outlet />
					</main>
				</Col>
			</Row>
			<Player />
		</Container>
	);
};

export default Layout;
