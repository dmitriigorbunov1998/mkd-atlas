import { MemoryRouter, Route, Routes } from 'react-router';
import { render, screen } from '@testing-library/react';
import { StaffDetailsPage } from './StaffDetailsPage';
import { describe, expect, it } from 'vitest';
import { getHousesForStaff, getStaff } from '../data/api';

function renderAt(path: string) {
  render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/staff/:staffId" element={<StaffDetailsPage />} />
      </Routes>
    </MemoryRouter>,
  );
}

describe('StaffDetailsPage', () => {
  it('shows a loading state first', () => {
    renderAt('/staff/s1');
    expect(screen.getByText('Загрузка...')).toBeInTheDocument();
  });

  it('shows the name and the role after loading', async () => {
    const [first] = await getStaff();
    if (!first) throw new Error('mock staff is empty');

    renderAt(`/staff/${first.id}`);

    expect(
      await screen.findByRole('heading', { name: first.name }),
    ).toBeInTheDocument();
    expect(screen.getByText(first.role)).toBeInTheDocument();
  });

  it('shows a message for an unknown id', async () => {
    renderAt('/staff/unknown');
    expect(await screen.findByText('Сотрудник не найден')).toBeInTheDocument();
  });

  it('links back to the staff list', () => {
    renderAt('/staff/s1');
    expect(screen.getByRole('link', { name: /Персонал/ })).toHaveAttribute(
      'href',
      '/staff',
    );
  });

  it('shows the assigned houses as links', async () => {
    const [first] = await getStaff();
    if (!first) throw new Error('mock staff is empty');
    const houses = await getHousesForStaff(first.id);

    renderAt(`/staff/${first.id}`);

    for (const house of houses) {
      const link = (await screen.findByText(house.name)).closest('a');
      expect(link).toHaveAttribute('href', `/houses/${house.id}`);
    }
  });
});
