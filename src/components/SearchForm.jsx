import { useId, useState } from 'react';
import { Button, Form, InputGroup } from 'react-bootstrap';
import { useNavigate } from 'react-router';
import { FaSearch } from 'react-icons/fa';

const SearchForm = () => {
	const [text, setText] = useState('');
	const navigate = useNavigate();
	// Il form compare sia nella sidebar sia nella barra in alto: ogni copia ha un id diverso
	const inputId = useId();

	const handleSubmit = (event) => {
		event.preventDefault();
		const query = text.trim();
		if (!query) return;
		// encodeURIComponent protegge i caratteri speciali come & e ?
		navigate(`/search?q=${encodeURIComponent(query)}`);
	};

	return (
		<Form onSubmit={handleSubmit}>
			<Form.Label htmlFor={inputId} className='fw-bold'>Cerca</Form.Label>
			<InputGroup>
				<Form.Control
					id={inputId}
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
