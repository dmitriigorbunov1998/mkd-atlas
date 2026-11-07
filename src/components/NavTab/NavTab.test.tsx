import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { NavTab } from './NavTab';

describe('NavTab', () => {
  it('renders a link with its text', () => {
    render(<NavTab href="#houses">МКД</NavTab>);

    expect(screen.getByRole('link', { name: 'МКД' })).toHaveAttribute(
      'href',
      '#houses',
    );
  });

  it('marks the current page when active', () => {
    render(
      <NavTab href="#houses" active>
        МКД
      </NavTab>,
    );

    expect(screen.getByRole('link')).toHaveAttribute('aria-current', 'page');
  });

  it('is not marked as current by default', () => {
    render(<NavTab href="#houses">МКД</NavTab>);

    expect(screen.getByRole('link')).not.toHaveAttribute('aria-current');
  });

  it('calls onClick when clicked', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn((event) => event.preventDefault());
    render(
      <NavTab href="#houses" onClick={onClick}>
        МКД
      </NavTab>,
    );

    await user.click(screen.getByRole('link', { name: 'МКД' }));

    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
