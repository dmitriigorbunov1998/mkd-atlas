import { Outlet } from 'react-router';
import { CircleButton } from '../components/CircleButton/CircleButton';
import { GlassPanel } from '../components/GlassPanel/GlassPanel';
import { NavTab } from '../components/NavTab/NavTab';
import styles from './AppShell.module.css';
import { NAV_ITEMS } from './navigation';
import { useTheme } from '../theme/useTheme';

export function AppShell() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className={styles.shell}>
      <header className={styles.topbar}>
        <nav aria-label="Разделы">
          <GlassPanel className={styles.tabs}>
            {NAV_ITEMS.map(({ path, label }) => (
              <NavTab key={path} to={path} end={path === '/'}>
                {label}
              </NavTab>
            ))}
          </GlassPanel>
        </nav>

        <GlassPanel className={styles.actions}>
          <CircleButton label="Сменить тему" onClick={toggleTheme}>
            {theme === 'dark' ? '☾' : '☀'}
          </CircleButton>
        </GlassPanel>
      </header>

      <main className={styles.content}>
        <Outlet />
      </main>
    </div>
  );
}
