import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { describe, expect, it } from 'vitest';
import { BackLink, PageHint, PagePanel, PageTitle } from './Page';

describe('Page components', () => {
  it('PagePanel renders its children and keeps a custom className', () => {
    render(<PagePanel className="extra">Содержимое</PagePanel>);

    expect(screen.getByText('Содержимое')).toHaveClass('extra');
  });

  it('PageTitle renders a level 1 heading', () => {
    render(<PageTitle>МКД</PageTitle>);

    expect(
      screen.getByRole('heading', { level: 1, name: 'МКД' }),
    ).toBeInTheDocument();
  });

  it('PageHint renders the text and passes other attributes', () => {
    render(<PageHint role="alert">Ошибка</PageHint>);

    expect(screen.getByRole('alert')).toHaveTextContent('Ошибка');
  });

  it('BackLink is a link to the given path', () => {
    render(
      <MemoryRouter>
        <BackLink to="/houses">Все дома</BackLink>
      </MemoryRouter>,
    );

    expect(screen.getByRole('link', { name: /Все дома/ })).toHaveAttribute(
      'href',
      '/houses',
    );
  });
});
