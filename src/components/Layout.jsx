import { Col, Container, Row } from 'react-bootstrap';
import { Outlet } from 'react-router';
import Sidebar from './Sidebar';

const Layout = () => {
	return (
		<Container fluid className='bg-black min-vh-100'>
			<Row>
				<Col md={4} lg={3} xl={2} className='p-2'>
					<Sidebar />
				</Col>
				<Col md={8} lg={9} xl={10} className='p-2'>
					<main className='bg-dark rounded-3 p-4 min-vh-100'>
						<Outlet />
					</main>
				</Col>
			</Row>
		</Container>
	);
};

export default Layout;
