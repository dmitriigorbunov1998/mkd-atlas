import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ListRow } from './ListRow';
import { MemoryRouter } from 'react-router';

describe('ListRow', () => {
  it('shows the title and the subtitle', () => {
    render(
      <ul>
        <ListRow icon="🏢" title="Корпус 1" subtitle="17 этажей" />
      </ul>,
    );

    expect(screen.getByText('Корпус 1')).toBeInTheDocument();
    expect(screen.getByText('17 этажей')).toBeInTheDocument();
  });

  it('renders no subtitle when it is not given', () => {
    render(
      <ul>
        <ListRow icon={null} title="Корпус 1" />
      </ul>,
    );

    expect(screen.getByRole('listitem')).toHaveTextContent(/^Корпус 1$/);
  });

  it('is a link when a path is given', () => {
    render(
      <MemoryRouter>
        <ul>
          <ListRow icon="🏢" title="Корпус 1" to="/houses/h1" />
        </ul>
      </MemoryRouter>,
    );

    expect(screen.getByRole('link', { name: /Корпус 1/ })).toHaveAttribute(
      'href',
      '/houses/h1',
    );
  });

  it('is not a link without a path', () => {
    render(
      <ul>
        <ListRow icon="🏢" title="Корпус 1" />
      </ul>,
    );

    expect(screen.queryByRole('link')).not.toBeInTheDocument();
  });
});
