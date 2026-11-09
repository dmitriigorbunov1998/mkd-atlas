import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, useLocation } from 'react-router';
import { describe, expect, it } from 'vitest';
import { NavTab } from './NavTab';

function CurrentPath() {
  const { pathname } = useLocation();

  return <p data-testid="path">{pathname}</p>;
}

describe('NavTab', () => {
  it('renders a link to the given path', () => {
    render(
      <MemoryRouter>
        <NavTab to="/houses">МКД</NavTab>
      </MemoryRouter>,
    );

    expect(screen.getByRole('link', { name: 'МКД' })).toHaveAttribute(
      'href',
      '/houses',
    );
  });

  it('marks the current page when the path matches', () => {
    render(
      <MemoryRouter initialEntries={['/houses']}>
        <NavTab to="/houses">МКД</NavTab>
      </MemoryRouter>,
    );

    expect(screen.getByRole('link', { name: 'МКД' })).toHaveAttribute(
      'aria-current',
      'page',
    );
  });

  it('is not marked as current on another path', () => {
    render(
      <MemoryRouter initialEntries={['/staff']}>
        <NavTab to="/houses">МКД</NavTab>
      </MemoryRouter>,
    );

    expect(screen.getByRole('link')).not.toHaveAttribute('aria-current');
  });

  it('navigates to its path on click', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter initialEntries={['/']}>
        <NavTab to="/houses">МКД</NavTab>
        <CurrentPath />
      </MemoryRouter>,
    );

    await user.click(screen.getByRole('link', { name: 'МКД' }));

    expect(screen.getByTestId('path')).toHaveTextContent('/houses');
  });
});
