import { useState } from 'react';
import { Button, Form, InputGroup } from 'react-bootstrap';
import { useNavigate } from 'react-router';
import { FaSearch } from 'react-icons/fa';

const SearchForm = () => {
	const [text, setText] = useState('');
	const navigate = useNavigate();

	const handleSubmit = (event) => {
		event.preventDefault();
		const query = text.trim();
		if (!query) return;
		// encodeURIComponent protegge i caratteri speciali come & e ?
		navigate(`/search?q=${encodeURIComponent(query)}`);
	};

	return (
		<Form onSubmit={handleSubmit}>
			<Form.Label htmlFor='search' className='fw-bold'>Cerca</Form.Label>
			<InputGroup>
				<Form.Control
					id='search'
					type='search'
					placeholder='Artisti, brani...'
					value={text}
					onChange={(event) => setText(event.target.value)}
				/>
				<Button type='submit' variant='success' aria-label='Cerca'>
					<FaSearch />
				</Button>
			</InputGroup>
		</Form>
	);
};

export default SearchForm;
