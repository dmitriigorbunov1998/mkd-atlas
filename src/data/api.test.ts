import { describe, expect, it } from 'vitest';
import {
  getHouse,
  getHouses,
  getServices,
  getStaff,
  getStaffForHouse,
} from './api';

describe('data api', () => {
  it('returns all houses', async () => {
    const houses = await getHouses();

    expect(houses.length).toBeGreaterThan(0);
  });

  it('finds a house by id', async () => {
    const house = await getHouse('h1');

    expect(house?.id).toBe('h1');
  });

  it('returns undefined for an unknown house', async () => {
    expect(await getHouse('unknown')).toBeUndefined();
  });

  it('returns all staff', async () => {
    const staff = await getStaff();

    expect(staff.length).toBeGreaterThan(0);
  });

  it('returns only the staff of the given house', async () => {
    const staff = await getStaffForHouse('h3');

    expect(staff.length).toBeGreaterThan(0);
    expect(staff.every((person) => person.houseIds.includes('h3'))).toBe(true);
  });

  it('returns an empty list for a house without staff', async () => {
    expect(await getStaffForHouse('h4')).toEqual([]);
  });

  it('returns all services', async () => {
    const services = await getServices();

    expect(services.length).toBeGreaterThan(0);
  });
});
