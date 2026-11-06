import { useState } from 'react';
import { GlassPanel } from './components/GlassPanel/GlassPanel.tsx';

type Theme = 'dark' | 'light';

export default function App() {
  const [theme, setTheme] = useState<Theme>('dark');

  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    setTheme(next);
  }

  return (
    <div style={{ padding: 24 }}>
      <GlassPanel style={{ width: 320, padding: 20 }}>
        <p style={{ margin: 0 }}>Атлас</p>
        <p style={{ color: 'var(--text-secondary)' }}>Тема: {theme}</p>
        <button onClick={toggleTheme}>Сменить тему</button>
      </GlassPanel>
    </div>
  );
}
