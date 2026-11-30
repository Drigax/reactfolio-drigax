/**
 * Picks the smallest rendition that covers the viewport at the device pixel
 * ratio, matching `object-fit: cover` scaling. The ratio is capped at 2 because
 * a background behind panels gains little from more. With `saveData`, always
 * returns the smallest rendition.
 */
export function pickSource(sources, media, viewport, saveData = false) {
	const sorted = [...sources].sort((a, b) => a.width - b.width);
	if (saveData || sorted.length === 1) {
		return sorted[0];
	}
	const dpr = Math.min(viewport.dpr || 1, 2);
	const scale = Math.max(viewport.width / media.width, viewport.height / media.height);
	const needed = media.width * scale * dpr;
	return sorted.find((s) => s.width >= needed) || sorted[sorted.length - 1];
}

/** True when a video that just ended should play again to fill its hold time. */
export function shouldReplay(playedSeconds, holdSeconds) {
	return playedSeconds < holdSeconds;
}

export function nextIndex(index, count) {
	return count === 0 ? 0 : (index + 1) % count;
}

export function prevIndex(index, count) {
	return count === 0 ? 0 : (index - 1 + count) % count;
}

export function prefersReducedMotion() {
	return (
		typeof window !== "undefined" &&
		typeof window.matchMedia === "function" &&
		window.matchMedia("(prefers-reduced-motion: reduce)").matches
	);
}

/** True when the browser reports it can play VP9 in WebM, the only video format the showreel ships. */
export function canPlayWebm() {
	if (typeof document === "undefined") return false;
	const probe = document.createElement("video");
	return typeof probe.canPlayType === "function" && probe.canPlayType('video/webm; codecs="vp9"') !== "";
}

export function prefersSaveData() {
	return (
		typeof navigator !== "undefined" &&
		Boolean(navigator.connection && navigator.connection.saveData)
	);
}
