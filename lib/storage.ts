'use client';

import { Item } from './types';

const STORAGE_KEY = 'command-center-items';

const ensureArray = (value: unknown): Item[] => {
  if (Array.isArray(value)) return value as Item[];
  return [];
};

export async function getAllItems(): Promise<Item[]> {
  if (typeof window === 'undefined') return [];
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return [];
  try {
    return ensureArray(JSON.parse(raw));
  } catch (err) {
    console.error('Failed to parse storage', err);
    return [];
  }
}

export async function getItem(id: string): Promise<Item | null> {
  const items = await getAllItems();
  return items.find((i) => i.id === id) ?? null;
}

export async function saveItem(item: Item): Promise<void> {
  if (typeof window === 'undefined') return;
  const items = await getAllItems();
  const existingIndex = items.findIndex((i) => i.id === item.id);
  if (existingIndex >= 0) {
    items[existingIndex] = item;
  } else {
    items.unshift(item);
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

export async function deleteItem(id: string): Promise<void> {
  if (typeof window === 'undefined') return;
  const items = await getAllItems();
  const next = items.filter((i) => i.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
}

export async function clearAll(): Promise<void> {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(STORAGE_KEY);
}
