import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { CircleButton } from './CircleButton';

describe('CircleButton', () => {
  it('is available by its label', () => {
    render(<CircleButton label="Сменить тему">☾</CircleButton>);

    expect(
      screen.getByRole('button', { name: 'Сменить тему' }),
    ).toBeInTheDocument();
  });

  it('calls onClick when clicked', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <CircleButton label="Сменить тему" onClick={onClick}>
        ☾
      </CircleButton>,
    );

    await user.click(screen.getByRole('button', { name: 'Сменить тему' }));

    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('does not submit a form by default', () => {
    render(<CircleButton label="Сменить тему">☾</CircleButton>);

    expect(screen.getByRole('button')).toHaveAttribute('type', 'button');
  });
});
