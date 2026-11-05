import { useState } from 'react';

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
      <div
        style={{
          width: 320,
          padding: 20,
          borderRadius: 'var(--radius-group)',
          background: 'var(--glass-bg)',
          border: '1px solid var(--shadow-panel)',
          boxShadow: 'var(--shadow-panel)',
          backdropFilter: 'blur(28px) saturate(1.5)',
        }}
      >
        <p style={{ margin: 0 }}>Атлас</p>
        <p style={{ color: 'var(--text-secondary' }}>Тема: {theme}</p>
        <button onClick={toggleTheme}>Сменить тему</button>
      </div>
    </div>
  );
}
