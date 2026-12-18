// Intestazione delle pagine Preferiti, Artista e Album: immagine, etichetta, titolo e dettagli
const PageHeader = ({ image, imageClassName = 'rounded', label, title, details, children }) => {
	return (
		<header className='d-flex flex-column flex-md-row align-items-md-end gap-4 mb-5'>
			{image && <img src={image} alt={title} width={200} height={200} className={`shadow ${imageClassName}`} />}
			<div>
				<p className='small fw-bold mb-1'>{label}</p>
				<h1 className='display-5 fw-bold'>{title}</h1>
				{details && <div className='text-secondary mb-3'>{details}</div>}
				{children}
			</div>
		</header>
	);
};

export default PageHeader;
