import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { describe, expect, it } from 'vitest';
import App from './App';
import userEvent from '@testing-library/user-event';

function renderAt(path: string) {
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );
}

describe('App routing', () => {
  it('shows the list of houses in the МКД section', async () => {
    renderAt('/houses');

    expect(await screen.findByText('Корпус 1')).toBeInTheDocument();
  });

  it('shows the scheme section on the root path', () => {
    renderAt('/');

    expect(screen.getByRole('heading', { name: 'Схема' })).toBeInTheDocument();
  });

  it('shows the section that matches the path', () => {
    renderAt('/staff');

    expect(
      screen.getByRole('heading', { name: 'Персонал' }),
    ).toBeInTheDocument();
  });

  it('marks the tab of the current section as active', () => {
    renderAt('/staff');

    expect(screen.getByRole('link', { name: 'Персонал' })).toHaveAttribute(
      'aria-current',
      'page',
    );
  });

  it('shows a not found page for an unknown path', () => {
    renderAt('/nowhere');

    expect(
      screen.getByRole('heading', { name: 'Страница не найдена' }),
    ).toBeInTheDocument();
  });

  it('keeps the МКД tab active on a house page', async () => {
    renderAt('/houses/h1');

    expect(screen.getByRole('link', { name: 'МКД' })).toHaveAttribute(
      'aria-current',
      'page',
    );
    expect(
      await screen.findByRole('heading', { name: 'Корпус 1' }),
    ).toBeInTheDocument();
  });

  it('opens a house from the list', async () => {
    const user = userEvent.setup();
    renderAt('/houses');

    await user.click(await screen.findByRole('link', { name: /Корпус 2/ }));

    expect(
      await screen.findByRole('heading', { name: 'Корпус 2' }),
    ).toBeInTheDocument();
  });
});
