import { describe, expect, it } from 'vitest';
import {
  getHouse,
  getHouses,
  getHousesForStaff,
  getServices,
  getStaff,
  getStaffForHouse,
  getStaffMember,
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

describe('getStaffMember', () => {
  it('returns the staff member by id', async () => {
    const [first] = await getStaff();
    if (!first) throw new Error('mock staff is empty');

    expect(await getStaffMember(first.id)).toEqual(first);
  });

  it('returns undefined for an unknown id', async () => {
    expect(await getStaffMember('unknown')).toBeUndefined();
  });
});

describe('getHousesForStaff', () => {
  it('returns the houses assigned to the staff member', async () => {
    const [first] = await getStaff();
    if (!first) throw new Error('mock staff is empty');

    const houses = await getHousesForStaff(first.id);

    expect(houses.map((house) => house.id).sort()).toEqual([
      ...first.houseIds.sort(),
    ]);
  });

  it('returns an empty list for an unknown id', async () => {
    expect(await getHousesForStaff('unknown')).toEqual([]);
  });
});
