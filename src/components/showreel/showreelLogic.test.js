import { nextIndex, pickSource, prevIndex, shouldReplay } from './showreelLogic';

const SOURCES = [{ width: 1920 }, { width: 640 }, { width: 1280 }];
const SQUARE = { width: 1920, height: 1920 };

describe('pickSource', () => {
	test('phone portrait covers the viewport height with the smallest sufficient rendition', () => {
		// 390x844 at 3x: cover scale is driven by height, 844 * 2 (capped dpr) = 1688 px.
		expect(pickSource(SOURCES, SQUARE, { width: 390, height: 844, dpr: 3 }).width).toBe(1920);
	});

	test('a small window at 1x takes the smallest rendition', () => {
		expect(pickSource(SOURCES, SQUARE, { width: 600, height: 400, dpr: 1 }).width).toBe(640);
	});

	test('a 1080p desktop at 1x takes the middle rendition', () => {
		expect(pickSource(SOURCES, SQUARE, { width: 1280, height: 720, dpr: 1 }).width).toBe(1280);
	});

	test('a viewport larger than every rendition takes the largest', () => {
		expect(pickSource(SOURCES, SQUARE, { width: 3840, height: 2160, dpr: 2 }).width).toBe(1920);
	});

	test('save-data always takes the smallest', () => {
		expect(pickSource(SOURCES, SQUARE, { width: 3840, height: 2160, dpr: 2 }, true).width).toBe(640);
	});
});

test('shouldReplay holds a short clip until its hold time has played', () => {
	expect(shouldReplay(4, 8)).toBe(true);
	expect(shouldReplay(8, 8)).toBe(false);
});

test('nextIndex wraps to the first item', () => {
	expect(nextIndex(0, 3)).toBe(1);
	expect(nextIndex(2, 3)).toBe(0);
	expect(nextIndex(0, 0)).toBe(0);
});

test('prevIndex wraps to the last item', () => {
	expect(prevIndex(1, 3)).toBe(0);
	expect(prevIndex(0, 3)).toBe(2);
	expect(prevIndex(0, 0)).toBe(0);
});
