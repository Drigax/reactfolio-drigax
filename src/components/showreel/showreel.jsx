import React, { useEffect, useMemo, useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
	faBackwardStep,
	faForwardStep,
	faPause,
	faPlay,
} from "@fortawesome/free-solid-svg-icons";

import SHOWREEL from "../../data/showreel.json";
import {
	canPlayWebm,
	nextIndex,
	pickSource,
	prevIndex,
	prefersReducedMotion,
	prefersSaveData,
	shouldReplay,
} from "./showreelLogic";

import "./styles/showreel.css";

/**
 * Full-viewport background that plays the showreel manifest in order and
 * loops. Each item shows its poster at once; video loads after the page's
 * `load` event. Video ships as VP9 WebM only: a browser that cannot play it,
 * or fails to load a file, steps through posters on each item's `hold`. A video shorter than its `hold` replays until `hold` seconds
 * have played; an image stays up for `hold` seconds. Playback starts paused
 * under `prefers-reduced-motion`, shows posters only under Save-Data, and
 * stops while the tab is hidden. Previous and next buttons jump between
 * items without changing the paused state.
 */
const Showreel = ({ items = SHOWREEL }) => {
	const [index, setIndex] = useState(0);
	const [paused, setPaused] = useState(prefersReducedMotion);
	const [activated, setActivated] = useState(() => !prefersReducedMotion());
	const [pageLoaded, setPageLoaded] = useState(
		() => typeof document !== "undefined" && document.readyState === "complete"
	);
	const [hidden, setHidden] = useState(false);
	const [mediaReady, setMediaReady] = useState(false);
	const videoRef = useRef(null);
	const playedRef = useRef(0);
	const saveData = useMemo(prefersSaveData, []);
	const webm = useMemo(canPlayWebm, []);
	const [failed, setFailed] = useState(false);

	const count = items.length;
	const item = count > 0 ? items[index % count] : null;
	const halted = paused || hidden;

	const source = useMemo(() => {
		if (!item) return null;
		return pickSource(
			item.sources,
			{ width: item.width, height: item.height },
			{
				width: window.innerWidth,
				height: window.innerHeight,
				dpr: window.devicePixelRatio,
			},
			saveData
		);
	}, [item, saveData]);

	useEffect(() => {
		if (pageLoaded) return undefined;
		const onLoad = () => setPageLoaded(true);
		window.addEventListener("load", onLoad);
		return () => window.removeEventListener("load", onLoad);
	}, [pageLoaded]);

	useEffect(() => {
		const onVisibility = () => setHidden(document.hidden);
		document.addEventListener("visibilitychange", onVisibility);
		return () => document.removeEventListener("visibilitychange", onVisibility);
	}, []);

	const goTo = (step) => {
		playedRef.current = 0;
		setMediaReady(false);
		setFailed(false);
		setIndex(step);
	};

	const advance = () => goTo((i) => nextIndex(i, count));

	const showVideo = Boolean(
		item && item.type === "video" && webm && !failed && !saveData && pageLoaded && activated
	);

	// Images, and every item under Save-Data, advance on a timer.
	useEffect(() => {
		if (!item || showVideo || halted || count < 2) return undefined;
		const timer = setTimeout(advance, item.hold * 1000);
		return () => clearTimeout(timer);
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [item, showVideo, halted, count]);

	useEffect(() => {
		const video = videoRef.current;
		if (!video) return;
		video.muted = true;
		if (halted) {
			video.pause();
		} else {
			const attempt = video.play();
			if (attempt && attempt.catch) attempt.catch(() => {});
		}
	}, [halted, showVideo, index]);

	useEffect(() => {
		if (count < 2) return;
		const next = items[nextIndex(index, count)];
		const preload = new Image();
		preload.src = next.poster;
	}, [index, count, items]);

	if (!item) return null;

	const onEnded = () => {
		const video = videoRef.current;
		playedRef.current += video && video.duration ? video.duration : item.hold;
		if (count < 2 || shouldReplay(playedRef.current, item.hold)) {
			if (count < 2) playedRef.current = 0;
			video.currentTime = 0;
			const attempt = video.play();
			if (attempt && attempt.catch) attempt.catch(() => {});
		} else {
			advance();
		}
	};

	const togglePaused = () => {
		setActivated(true);
		setPaused((p) => !p);
	};

	const mediaStyle = { objectPosition: item.focus };

	return (
		<React.Fragment>
			<div className="showreel" aria-hidden="true">
				<img
					key={`poster-${item.id}`}
					className="showreel-layer showreel-poster"
					src={item.poster}
					alt=""
					style={mediaStyle}
				/>
				{item.type === "image" && !saveData && (
					<img
						key={`image-${item.id}`}
						className={`showreel-layer${mediaReady ? " is-ready" : ""}`}
						src={source.webp}
						alt=""
						style={mediaStyle}
						onLoad={() => setMediaReady(true)}
					/>
				)}
				{showVideo && (
					<video
						key={`video-${item.id}-${source.width}`}
						ref={videoRef}
						className={`showreel-layer${mediaReady ? " is-ready" : ""}`}
						style={mediaStyle}
						muted
						playsInline
						autoPlay={!halted}
						preload="auto"
						poster={item.poster}
						onPlaying={() => setMediaReady(true)}
						onEnded={onEnded}
					>
						<source
							src={source.webm}
							type="video/webm"
							onError={() => setFailed(true)}
						/>
					</video>
				)}
			</div>

			<div className="showreel-controls">
				{count > 1 && (
					<button
						type="button"
						className="showreel-button"
						onClick={() => goTo((i) => prevIndex(i, count))}
						aria-label="Previous showreel item"
					>
						<FontAwesomeIcon icon={faBackwardStep} />
					</button>
				)}
				<button
					type="button"
					className="showreel-button showreel-toggle"
					onClick={togglePaused}
					aria-pressed={paused}
					aria-label={paused ? "Play background showreel" : "Pause background showreel"}
				>
					<FontAwesomeIcon icon={paused ? faPlay : faPause} />
				</button>
				{count > 1 && (
					<button
						type="button"
						className="showreel-button"
						onClick={advance}
						aria-label="Next showreel item"
					>
						<FontAwesomeIcon icon={faForwardStep} />
					</button>
				)}
				<div className="showreel-caption">
					{item.link ? (
						<a href={item.link} target="_blank" rel="noreferrer">
							{item.linkText || item.title}
						</a>
					) : (
						<span>{item.title}</span>
					)}
					{count > 1 && (
						<span className="showreel-count">
							{index + 1}/{count}
						</span>
					)}
				</div>
			</div>
		</React.Fragment>
	);
};

export default Showreel;
