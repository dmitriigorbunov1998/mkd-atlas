import { Route, Routes } from 'react-router';
import { AppShell } from './app/AppShell';
import { NAV_ITEMS } from './app/navigation';
import { PlaceholderPage } from './pages/PlaceholderPage';

export default function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        {NAV_ITEMS.map(({ path, label }) => (
          <Route
            key={path}
            path={path}
            element={<PlaceholderPage title={label} />}
          />
        ))}
        <Route
          path="*"
          element={<PlaceholderPage title="Страница не найдена" />}
        />
      </Route>
    </Routes>
  );
}
