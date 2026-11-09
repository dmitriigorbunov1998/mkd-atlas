import { useState } from 'react';
import { GlassPanel } from './components/GlassPanel/GlassPanel';
import { CircleButton } from './components/CircleButton/CircleButton';
import { NavTab } from './components/NavTab/NavTab';

type Theme = 'dark' | 'light';

const TABS = [
  'Схема',
  'МКД',
  'Персонал',
  'Обслуживание',
  'Заявки',
  'Документы',
];

export default function App() {
  const [theme, setTheme] = useState<Theme>('dark');
  const [activeTab, setActiveTab] = useState('Схема');

  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    setTheme(next);
  }

  return (
    <div
      style={{
        padding: 24,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        gap: 16,
      }}
    >
      <GlassPanel
        style={{
          display: 'inline-flex',
          gap: 2,
          padding: 4,
          borderRadius: 'var(--radius-pill)',
        }}
      >
        {TABS.map((tab) => (
          <NavTab
            key={tab}
            href={`#${tab}`}
            active={tab === activeTab}
            onClick={(event) => {
              event.preventDefault();
              setActiveTab(tab);
            }}
          >
            {tab}
          </NavTab>
        ))}
      </GlassPanel>

      <GlassPanel
        style={{
          width: 320,
          padding: 20,
        }}
      >
        <p style={{ margin: 0 }}>Атлас</p>
        <p style={{ color: 'var(--text-secondary)' }}>Тема: {theme}</p>
        <CircleButton label="Сменить тему" onClick={toggleTheme}>
          {theme === 'dark' ? '☾' : '☀'}
        </CircleButton>
      </GlassPanel>
    </div>
  );
}
