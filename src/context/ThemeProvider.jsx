import { useEffect, useState } from 'react';
import { ThemeContext } from './ThemeContext';
import { loadState, saveState } from '../utils/localStorage';

const ThemeProvider = ({ children }) => {
	// Il tema salvato si legge già al primo render
	const [theme, setTheme] = useState(() => (loadState('theme') === 'light' ? 'light' : 'dark'));

	// Bootstrap 5.3 cambia tutti i colori in base a data-bs-theme sul tag <html>
	useEffect(() => {
		document.documentElement.setAttribute('data-bs-theme', theme);
		saveState('theme', theme);
	}, [theme]);

	const toggleTheme = () => {
		setTheme(theme === 'dark' ? 'light' : 'dark');
	};

	return <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>;
};

export default ThemeProvider;
