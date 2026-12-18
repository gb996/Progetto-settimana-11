import { useEffect, useRef, useState } from 'react';
import { Button, Col, Form, Row } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { FaPause, FaPlay, FaRandom, FaRedo, FaStepBackward, FaStepForward, FaVolumeUp } from 'react-icons/fa';
import { playQueue, selectCurrentSong, selectPlayer, setIsPlaying, togglePlay } from '../redux/playerSlice';
import { formatDuration, getRandomIndex } from '../utils/songs';
import LikeButton from './LikeButton';
import ArtistLink from './ArtistLink';

const Player = () => {
	const { queue, currentIndex, isPlaying } = useSelector(selectPlayer);
	const currentSong = useSelector(selectCurrentSong);
	const dispatch = useDispatch();
	// Riferimento all'elemento <audio>: serve per play(), pause(), currentTime e volume
	const audioRef = useRef(null);
	// Questi valori servono solo al player: stato locale, non Redux
	const [currentTime, setCurrentTime] = useState(0);
	const [duration, setDuration] = useState(0);
	const [volume, setVolume] = useState(0.8);
	const [isRepeat, setIsRepeat] = useState(false);
	const [isShuffle, setIsShuffle] = useState(false);

	// Allinea l'audio a isPlaying, anche quando cambia brano
	useEffect(() => {
		const audio = audioRef.current;
		if (!audio) return;
		if (isPlaying) {
			audio.play().catch((error) => {
				// AbortError: il brano è stato cambiato prima che partisse, non è un problema
				if (error.name !== 'AbortError') dispatch(setIsPlaying(false));
			});
		} else {
			audio.pause();
		}
	}, [isPlaying, currentSong, dispatch]);

	useEffect(() => {
		if (audioRef.current) audioRef.current.volume = volume;
	}, [volume, currentSong]);

	if (!currentSong) {
		return (
			<footer className='sticky-bottom bg-body py-3 text-center text-secondary'>
				Scegli un brano e premi play per ascoltarlo.
			</footer>
		);
	}

	// Con lo shuffle il brano dopo è uno a caso della coda, quindi ce n'è sempre uno (se la coda ha almeno 2 brani)
	const hasNext = isShuffle ? queue.length > 1 : currentIndex < queue.length - 1;
	const nextIndex = () => (isShuffle ? getRandomIndex(queue.length, currentIndex) : currentIndex + 1);

	const playAt = (index) => {
		dispatch(playQueue({ songs: queue, index }));
	};

	const handlePrevious = () => {
		// Sul primo brano della coda, Precedente lo fa ripartire dall'inizio
		if (currentIndex > 0) {
			playAt(currentIndex - 1);
		} else {
			audioRef.current.currentTime = 0;
		}
	};

	const handleNext = () => {
		if (hasNext) playAt(nextIndex());
	};

	// Con ripeti attivo loop fa ricominciare il brano e ended non arriva
	const handleEnded = () => {
		if (hasNext) {
			playAt(nextIndex());
		} else {
			dispatch(setIsPlaying(false));
		}
	};

	const handleSeek = (event) => {
		const time = Number(event.target.value);
		audioRef.current.currentTime = time;
		setCurrentTime(time);
	};

	return (
		<footer className='sticky-bottom bg-body pt-2'>
			<audio
				ref={audioRef}
				src={currentSong.preview}
				loop={isRepeat}
				onTimeUpdate={(event) => setCurrentTime(event.target.currentTime)}
				onLoadedMetadata={(event) => setDuration(event.target.duration)}
				onEnded={handleEnded}
			/>
			<Row className='align-items-center g-3 px-2 pb-2'>
				{/* Brano in riproduzione */}
				<Col xs={12} md={4} lg={3} className='d-flex align-items-center gap-3'>
					<img src={currentSong.album.cover_small} alt={currentSong.album.title} width={56} height={56} className='rounded' />
					<div className='overflow-hidden'>
						<div className='fw-bold text-truncate'>{currentSong.title}</div>
						<div className='small text-truncate'>
							<ArtistLink name={currentSong.artist.name} />
						</div>
					</div>
					<LikeButton song={currentSong} />
				</Col>

				{/* Comandi e barra di avanzamento */}
				<Col xs={12} md={8} lg={6}>
					<div className='d-flex justify-content-center align-items-center gap-3'>
						<Button
							variant='link'
							className={`p-0 ${isShuffle ? 'text-success' : 'text-body'}`}
							onClick={() => setIsShuffle(!isShuffle)}
							aria-label={isShuffle ? 'Disattiva riproduzione casuale' : 'Attiva riproduzione casuale'}
							aria-pressed={isShuffle}
						>
							<FaRandom />
						</Button>
						<Button variant='link' className='text-body p-0' onClick={handlePrevious} aria-label='Precedente'>
							<FaStepBackward />
						</Button>
						<Button
							variant='success'
							className='rounded-circle d-flex align-items-center justify-content-center p-2'
							onClick={() => dispatch(togglePlay())}
							aria-label={isPlaying ? 'Pausa' : 'Riproduci'}
						>
							{isPlaying ? <FaPause /> : <FaPlay />}
						</Button>
						<Button variant='link' className='text-body p-0' onClick={handleNext} disabled={!hasNext} aria-label='Successivo'>
							<FaStepForward />
						</Button>
						<Button
							variant='link'
							className={`p-0 ${isRepeat ? 'text-success' : 'text-body'}`}
							onClick={() => setIsRepeat(!isRepeat)}
							aria-label={isRepeat ? 'Disattiva ripeti' : 'Attiva ripeti'}
							aria-pressed={isRepeat}
						>
							<FaRedo />
						</Button>
					</div>
					<div className='d-flex align-items-center gap-2 small text-secondary'>
						<span>{formatDuration(currentTime)}</span>
						<Form.Range
							min={0}
							max={duration || 0}
							step={0.1}
							value={currentTime}
							onChange={handleSeek}
							aria-label='Avanzamento del brano'
						/>
						<span>{formatDuration(duration)}</span>
					</div>
				</Col>

				{/* Volume: nascosto sugli schermi piccoli, dove si usa quello del telefono */}
				<Col lg={3} className='d-none d-lg-flex align-items-center justify-content-end gap-2'>
					<FaVolumeUp className='text-secondary' />
					<Form.Range
						className='w-50'
						min={0}
						max={1}
						step={0.01}
						value={volume}
						onChange={(event) => setVolume(Number(event.target.value))}
						aria-label='Volume'
					/>
				</Col>
			</Row>
		</footer>
	);
};

export default Player;
