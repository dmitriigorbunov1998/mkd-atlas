import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MemoryRouter } from 'react-router';
import { getStaff } from '../data/api.ts';
import { pluralize } from '../utils/pluralize.ts';
import { StaffPage } from './StaffPage.tsx';

function renderPage() {
  render(
    <MemoryRouter>
      <StaffPage />
    </MemoryRouter>,
  );
}

describe('HousesPage', () => {
  it('shows the section title', () => {
    renderPage();
    expect(
      screen.getByRole('heading', { name: 'Персонал' }),
    ).toBeInTheDocument();
  });

  it('shows a loading state first', () => {
    renderPage();
    expect(screen.getByText('Загрузка...')).toBeInTheDocument();
  });

  it('renders every staff member after loading', async () => {
    const staff = await getStaff();
    renderPage();

    for (const person of staff) {
      expect(await screen.findByText(person.name)).toBeInTheDocument();
    }
  });

  it('shows the role and the member of houses for a staff member', async () => {
    const [first] = await getStaff();
    if (!first) throw new Error('mock staff is empty');

    renderPage();

    const count = first.houseIds.length;
    const expected = `${first.role} · ${count} ${pluralize(count, ['дом', 'дома', 'домов'])}`;

    expect(await screen.findByText(expected)).toBeInTheDocument();
  });
});
