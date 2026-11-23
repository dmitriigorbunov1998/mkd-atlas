import type { House, Service, Staff } from '../domain/types';
import { houses } from './mock/houses';
import { services } from './mock/services';
import { staff } from './mock/staff';

export async function getHouses(): Promise<House[]> {
  return houses;
}

export async function getHouse(id: string): Promise<House | undefined> {
  return houses.find((house) => house.id === id);
}

export async function getStaff(): Promise<Staff[]> {
  return staff;
}

export async function getStaffForHouse(houseId: string): Promise<Staff[]> {
  return staff.filter((person) => person.houseIds.includes(houseId));
}

export async function getServices(): Promise<Service[]> {
  return services;
}

export async function getStaffMember(id: string): Promise<Staff | undefined> {
  return staff.find((person) => person.id === id);
}

export async function getHousesForStaff(staffId: string): Promise<House[]> {
  const member = staff.find((person) => person.id === staffId);
  if (!member) return [];

  return houses.filter((house) => member.houseIds.includes(house.id));
}
