import type { ReactElement } from 'react';
import { Route, Routes } from 'react-router';
import { AppShell } from './app/AppShell';
import { NAV_ITEMS } from './app/navigation';
import { HousesPage } from './pages/HousesPage';
import { PlaceholderPage } from './pages/PlaceholderPage';
import { HouseDetailPage } from './pages/HouseDetailsPage';
import { StaffPage } from './pages/StaffPage';
import { StaffDetailsPage } from './pages/StaffDetailsPage.tsx';

const PAGE_BY_PATH: Record<string, ReactElement> = {
  '/houses': <HousesPage />,
  '/staff': <StaffPage />,
};

export default function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        {NAV_ITEMS.map(({ path, label }) => (
          <Route
            key={path}
            path={path}
            element={PAGE_BY_PATH[path] ?? <PlaceholderPage title={label} />}
          />
        ))}
        <Route path="/houses/:houseId" element={<HouseDetailPage />} />
        <Route path="/staff/:staffId" element={<StaffDetailsPage />} />
        <Route
          path="*"
          element={<PlaceholderPage title="Страница не найдена" />}
        />
      </Route>
    </Routes>
  );
}
