import React from 'react';
import { fireEvent, render, screen, within } from '@testing-library/react';
import App from './App';

beforeEach(() => {
  window.scrollTo = jest.fn();
  Element.prototype.scrollIntoView = jest.fn();
  window.location.hash = '';
});

const mockCommit = () => {
  global.fetch = jest.fn().mockResolvedValue({
    ok: true,
    json: async () => ({
      commit: { message: 'test commit\n\nbody', committer: { date: '2025-06-15T12:00:00Z' } },
    }),
  }) as any;
};

test('renders the blurb and every entry', async () => {
  mockCommit();
  render(<App />);

  expect(screen.getByRole('heading', { name: 'Iván Mokeyev' })).toBeInTheDocument();
  expect(screen.getByText(/undergraduate at Cornell/)).toBeInTheDocument();
  expect(await screen.findByText('last update - "test commit" — June 15, 2025')).toBeInTheDocument();

  screen.getAllByRole('button', { name: 'click me to view more' }).forEach((button) => fireEvent.click(button));

  [
    'Teradyne',
    'Cornell Custom Silicon Systems',
    'Quantum Computing Association',
    'Multi-core TinyRiscV2 Processor System',
    '1kB SRAM array in GPDK045',
    'Computer Systems Lab: Batten Research Group',
    'Jane Street Protocol Emulation and Hardware Debugging ASIC',
    'RF I/Q Synthesizer & Modulator for Ion Trap Systems',
    'Jane Street ASIC Reverse Engineering',
    'C++ ML Library w/ Arena Memory Allocator',
  ].forEach((name) => {
    expect(screen.getByRole('link', { name })).toBeInTheDocument();
  });
});

test('sections show three entries until expanded, and collapse again', () => {
  mockCommit();
  render(<App />);
  const [projectList, experienceList] = screen.getAllByRole('list');
  const count = (list: HTMLElement) => within(list).getAllByRole('listitem').length;
  expect([count(projectList), count(experienceList)]).toEqual([3, 3]);

  fireEvent.click(screen.getAllByRole('button', { name: 'click me to view more' })[0]);
  expect(count(projectList)).toBeGreaterThan(3);
  expect(count(experienceList)).toBe(3);

  fireEvent.click(screen.getByRole('button', { name: 'click me to view less' }));
  expect(count(projectList)).toBe(3);
});

test('still renders when the last commit cannot be fetched', async () => {
  global.fetch = jest.fn().mockRejectedValue(new Error('offline')) as any;
  render(<App />);
  expect(await screen.findByText('last update -')).toBeInTheDocument();
});

test('doc pages list their sections in the sidebar and open at a linked section', () => {
  mockCommit();
  window.location.hash = '#/docs/c2s2/my-role';
  render(<App />);

  const sidebar = screen.getByRole('navigation', { name: 'On this page' });
  const links = within(sidebar).getAllByRole('link');
  expect(links.map((link) => link.textContent)).toEqual([
    'Overview',
    'Quick links',
    'My Role',
    'Parametric Hierarchical Systolic Array Flow',
    'Physical Design Flow',
  ]);
  expect(links[2]).toHaveAttribute('href', '#/docs/c2s2/my-role');

  const heading = screen.getByRole('heading', { name: 'My Role' });
  expect((Element.prototype.scrollIntoView as jest.Mock).mock.instances[0]).toBe(heading);
});

test.each([
  ['Batten_Research', 'Computer Systems Lab: Batten Research Group'],
  ['Protocol_ASIC', 'Jane Street Protocol Emulation and Hardware Debugging ASIC'],
  ['IQ_Modulator', 'RF I/Q Synthesizer & Modulator for Ion Trap Systems'],
  ['ASIC_Reverse_Engineering', 'Jane Street ASIC Reverse Engineering'],
  ['ML_Library', 'C++ ML Library w/ Arena Memory Allocator'],
])('%s entry opens its own doc page', (id, title) => {
  window.location.hash = `#/docs/${id}`;
  render(<App />);
  expect(screen.getByRole('heading', { level: 1, name: title })).toBeInTheDocument();
});
