import { Route, Routes } from 'react-router';
import Layout from './components/Layout';
import Home from './pages/Home';
import SearchResults from './pages/SearchResults';
import Liked from './pages/Liked';

const App = () => {
	return (
		<Routes>
			<Route element={<Layout />}>
				<Route path='/' element={<Home />} />
				<Route path='/search' element={<SearchResults />} />
				<Route path='/preferiti' element={<Liked />} />
			</Route>
		</Routes>
	);
};

export default App;
