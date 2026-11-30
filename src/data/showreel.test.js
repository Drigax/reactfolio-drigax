import fs from 'fs';
import path from 'path';

import SHOWREEL from './showreel.json';

const PUBLIC = path.join(__dirname, '..', '..', 'public');
const exists = (url) => fs.existsSync(path.join(PUBLIC, url));

test('the manifest lists at least one item', () => {
	expect(SHOWREEL.length).toBeGreaterThan(0);
});

test.each(SHOWREEL.map((item) => [item.id, item]))('%s has every file it references', (id, item) => {
	expect(exists(item.poster)).toBe(true);
	expect(item.sources.length).toBeGreaterThan(0);
	for (const source of item.sources) {
		const files = item.type === 'video' ? [source.webm, source.mp4] : [source.webp];
		for (const file of files) {
			expect(exists(file)).toBe(true);
		}
	}
});
