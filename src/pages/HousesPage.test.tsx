import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { houses } from '../data/mock/houses';
import { HousesPage } from './HousesPage';
import { MemoryRouter } from 'react-router';

function renderPage() {
  render(
    <MemoryRouter>
      <HousesPage />
    </MemoryRouter>,
  );
}

describe('HousesPage', () => {
  it('shows a loading message and then the houses', async () => {
    renderPage();

    expect(screen.getByText('Загрузка...')).toBeInTheDocument();
    expect(await screen.findByText('Корпус 1')).toBeInTheDocument();
    expect(screen.queryByText('Загрузка...')).not.toBeInTheDocument();
    expect(screen.getAllByRole('listitem')).toHaveLength(houses.length);
  });

  it('shows floors and endtrances with correct word forms', async () => {
    renderPage();

    expect(
      await screen.findByText('17 этажей · 4 подъезда'),
    ).toBeInTheDocument();
    expect(screen.getByText('9 этажей · 2 подъезда')).toBeInTheDocument();
  });

  it('links every house to its details page', async () => {
    renderPage();

    expect(
      await screen.findByRole('link', { name: /Корпус 1/ }),
    ).toHaveAttribute('href', '/houses/h1');
  });

  it('shows the section title', () => {
    renderPage();

    expect(screen.getByRole('heading', { name: 'МКД' })).toBeInTheDocument();
  });
});
