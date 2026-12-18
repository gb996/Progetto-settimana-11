import { Form } from 'react-bootstrap';
import { SORT_OPTIONS } from '../utils/songs';

const SortSelect = ({ value, onChange }) => {
	return (
		<Form.Select
			size='sm'
			className='w-auto'
			value={value}
			onChange={(event) => onChange(event.target.value)}
			aria-label='Ordina i risultati'
		>
			{SORT_OPTIONS.map((option) => (
				<option key={option.value} value={option.value}>
					Ordina per: {option.label}
				</option>
			))}
		</Form.Select>
	);
};

export default SortSelect;
