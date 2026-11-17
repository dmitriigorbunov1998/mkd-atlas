import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ListGroup } from './ListGroup';

describe('ListGroup', () => {
  it('renders its children as list items', () => {
    render(
      <ListGroup>
        <li>Первый</li>
        <li>Второй</li>
      </ListGroup>,
    );

    expect(screen.getAllByRole('listitem')).toHaveLength(2);
  });

  it('keeps a custom className next to its own', () => {
    render(<ListGroup className="extra" />);

    expect(screen.getByRole('list')).toHaveClass('extra');
  });
});
