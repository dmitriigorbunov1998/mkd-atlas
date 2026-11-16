import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ListRow } from './ListRow';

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
});
