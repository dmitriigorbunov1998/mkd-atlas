import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { houses } from '../data/mock/houses';
import { HousesPage } from './HousesPage';

describe('HousesPage', () => {
  it('shows a loading message and then the houses', async () => {
    render(<HousesPage />);

    expect(screen.getByText('Загрузка...')).toBeInTheDocument();
    expect(await screen.findByText('Корпус 1')).toBeInTheDocument();
    expect(screen.queryByText('Загрузка...')).not.toBeInTheDocument();
    expect(screen.getAllByRole('listitem')).toHaveLength(houses.length);
  });

  it('shows floors and endtrances with correct word forms', async () => {
    render(<HousesPage />);

    expect(
      await screen.findByText('17 этажей · 4 подъезда'),
    ).toBeInTheDocument();
    expect(screen.getByText('9 этажей · 2 подъезда')).toBeInTheDocument();
  });
});
