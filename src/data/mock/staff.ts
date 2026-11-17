import type { Staff } from '../../domain/types';

export const staff: Staff[] = [
  {
    id: 's1',
    name: 'Алексей Тестов',
    role: 'Мастер участка',
    houseIds: ['h1', 'h2', 'h3'],
  },
  {
    id: 's2',
    name: 'Мария Образцова',
    role: 'Сантехник',
    houseIds: ['h1', 'h2'],
  },
  {
    id: 's3',
    name: 'Пётр Примеров',
    role: 'Электрик',
    houseIds: ['h2', 'h3'],
  },
];
