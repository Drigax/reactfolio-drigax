// jest-dom adds custom jest matchers for asserting on DOM nodes.
import '@testing-library/jest-dom';

// jsdom implements neither media playback nor matchMedia.
Object.defineProperty(window.HTMLMediaElement.prototype, 'play', {
	configurable: true,
	value: () => Promise.resolve(),
});
Object.defineProperty(window.HTMLMediaElement.prototype, 'pause', {
	configurable: true,
	value: () => {},
});
window.matchMedia =
	window.matchMedia ||
	((query) => ({
		matches: false,
		media: query,
		addEventListener: () => {},
		removeEventListener: () => {},
	}));
window.scrollTo = () => {};
