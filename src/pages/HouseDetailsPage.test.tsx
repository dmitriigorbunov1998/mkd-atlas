import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router';
import { describe, expect, it } from 'vitest';
import { HouseDetailPage } from './HouseDetailsPage';

function renderAt(path: string) {
  render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/houses/:houseId" element={<HouseDetailPage />} />
      </Routes>
    </MemoryRouter>,
  );
}

describe('HouseDetailsPage', () => {
  it('shows the house name, address, floors and entrances', async () => {
    renderAt('/houses/h1');

    expect(
      await screen.findByRole('heading', { name: 'Корпус 1' }),
    ).toBeInTheDocument();
    expect(screen.getByText('ЖК «Пример», корпус 1')).toBeInTheDocument();
    expect(screen.getByText('17 этажей')).toBeInTheDocument();
    expect(screen.getByText('4 подъезда')).toBeInTheDocument();
  });

  it('shows a message for an unknown house', async () => {
    renderAt('/houses/unknown');

    expect(await screen.findByText('Дом не найден')).toBeInTheDocument();
  });

  it('has a link back to the list', () => {
    renderAt('/houses/h1');

    expect(screen.getByRole('link', { name: /Все дома/ })).toHaveAttribute(
      'href',
      '/houses',
    );
  });
});
