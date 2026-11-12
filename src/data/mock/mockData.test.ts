import { describe, expect, it } from 'vitest';
import { houses } from './houses';
import { services } from './services';
import { staff } from './staff';

function hasUniqueIds(items: { id: string }[]) {
  const ids = items.map((item) => item.id);

  return new Set(ids).size === ids.length;
}

describe('mockData', () => {
  it('has unique ids in every collection', () => {
    expect(hasUniqueIds(houses)).toBe(true);
    expect(hasUniqueIds(staff)).toBe(true);
    expect(hasUniqueIds(services)).toBe(true);
  });

  it('keeps staff references to existing houses', () => {
    const houseIds = new Set(houses.map((house) => house.id));

    for (const person of staff) {
      for (const houseId of person.houseIds) {
        expect(houseIds.has(houseId)).toBe(true);
      }
    }
  });

  it('has positive floors and entrances in every house', () => {
    for (const house of houses) {
      expect(house.floors).toBeGreaterThan(0);
      expect(house.entrances).toBeGreaterThan(0);
    }
  });
});
