import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { GlassPanel } from './GlassPanel';

describe('GlassPanel', () => {
  it('renders its children', () => {
    render(<GlassPanel>Атлас</GlassPanel>);

    expect(screen.getByText('Атлас')).toBeInTheDocument();
  });

  it('keeps a custom className next to its own', () => {
    render(<GlassPanel className="extra">Атлас</GlassPanel>);

    expect(screen.getByText('Атлас')).toHaveClass('extra');
  });

  it('passes other attributes to the element', () => {
    render(<GlassPanel aria-label="Панель">Атлас</GlassPanel>);

    expect(screen.getByLabelText('Панель')).toBeInTheDocument();
  });
});
