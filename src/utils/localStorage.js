// Legge una voce del localStorage; se manca o non è JSON valido restituisce undefined
export const loadState = (key) => {
	try {
		const saved = localStorage.getItem(key);
		return saved ? JSON.parse(saved) : undefined;
	} catch {
		return undefined;
	}
};

// Scrive una voce; se il localStorage è pieno o bloccato l'app continua a funzionare
export const saveState = (key, value) => {
	try {
		localStorage.setItem(key, JSON.stringify(value));
	} catch {
		console.warn(`Impossibile salvare "${key}" nel localStorage`);
	}
};
