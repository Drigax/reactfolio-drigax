import { act, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';

import App from './App';
import INFO from './data/user';
import ARTICLES_DATA from './data/articles';
import SHOWREEL from './data/showreel.json';

const renderAt = (path) =>
	render(
		<MemoryRouter initialEntries={[path]}>
			<App />
		</MemoryRouter>
	);

test.each([
	['/', INFO.homepage.title],
	['/about', INFO.about.title.trim()],
	['/projects', 'Things I’ve made trying to put my dent in the universe.'],
	['/articles', INFO.articles.title],
	['/contact', INFO.contact.title],
	['/article/1', ARTICLES_DATA.articles[0].title],
	['/no-such-page', /Oops!/],
])('%s renders its heading', (path, heading) => {
	renderAt(path);
	expect(screen.getByRole('heading', { level: 1, name: heading })).toBeInTheDocument();
});

test('an out-of-range article slug renders the not-found page', () => {
	renderAt('/article/999');
	expect(screen.getByRole('heading', { level: 1, name: /Oops!/ })).toBeInTheDocument();
});

test('every project appears on the projects page', () => {
	renderAt('/projects');
	for (const project of INFO.projects) {
		expect(screen.getByRole('heading', { level: 3, name: project.title })).toBeInTheDocument();
	}
});

test('the showreel pause button toggles', () => {
	renderAt('/');
	const button = screen.getByRole('button', { name: 'Pause background showreel' });
	fireEvent.click(button);
	expect(screen.getByRole('button', { name: 'Play background showreel' })).toHaveAttribute('aria-pressed', 'true');
});

test('the showreel previous and next buttons step through items and wrap', () => {
	renderAt('/');
	const count = SHOWREEL.length;
	const counter = () => document.querySelector('.showreel-count').textContent;
	const next = () => fireEvent.click(screen.getByRole('button', { name: 'Next showreel item' }));
	const prev = () => fireEvent.click(screen.getByRole('button', { name: 'Previous showreel item' }));
	expect(counter()).toBe(`1/${count}`);
	next();
	expect(counter()).toBe(`2/${count}`);
	prev();
	prev();
	expect(counter()).toBe(`${count}/${count}`);
	next();
	expect(counter()).toBe(`1/${count}`);
});

test('without WebM support the showreel advances on each item\'s hold', () => {
	jest.useFakeTimers();
	try {
		renderAt('/');
		const counter = () => document.querySelector('.showreel-count').textContent;
		expect(counter()).toBe(`1/${SHOWREEL.length}`);
		act(() => {
			jest.advanceTimersByTime(SHOWREEL[0].hold * 1000);
		});
		expect(counter()).toBe(`2/${SHOWREEL.length}`);
	} finally {
		jest.useRealTimers();
	}
});
