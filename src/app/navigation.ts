export type NavItem = {
  path: string;
  label: string;
};

export const NAV_ITEMS: NavItem[] = [
  { path: '/', label: 'Схема' },
  { path: '/houses', label: 'МКД' },
  { path: '/staff', label: 'Персонал' },
  { path: '/servives', label: 'Обслуживание' },
  { path: '/requests', label: 'Заявки' },
  { path: '/documents', label: 'Документы' },
];
