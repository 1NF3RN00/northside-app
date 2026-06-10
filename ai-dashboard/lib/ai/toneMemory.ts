export interface ToneMemoryEntry {
  id: string;
  name: string;
  content: string;
  savedAt: string;
}

export function parseToneMemoryEntries(value: unknown): ToneMemoryEntry[] {
  if (!Array.isArray(value)) return [];

  return value.filter(
    (entry): entry is ToneMemoryEntry =>
      !!entry &&
      typeof entry === "object" &&
      typeof (entry as ToneMemoryEntry).id === "string" &&
      typeof (entry as ToneMemoryEntry).name === "string" &&
      typeof (entry as ToneMemoryEntry).content === "string" &&
      typeof (entry as ToneMemoryEntry).savedAt === "string",
  );
}

const STORAGE_PREFIX = "tone-memory";

function storageKey(userId: string) {
  return `${STORAGE_PREFIX}:${userId}`;
}

export function loadToneMemoryFromStorage(userId: string): ToneMemoryEntry[] {
  if (typeof window === "undefined") return [];

  try {
    const raw = window.localStorage.getItem(storageKey(userId));
    if (!raw) return [];

    return parseToneMemoryEntries(JSON.parse(raw));
  } catch {
    return [];
  }
}

export function saveToneMemoryToStorage(
  userId: string,
  entries: ToneMemoryEntry[],
) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(storageKey(userId), JSON.stringify(entries));
}

export function createToneMemoryEntry(
  name: string,
  content: string,
  existingCount: number,
): ToneMemoryEntry {
  const trimmedName = name.trim();

  return {
    id: crypto.randomUUID(),
    name: trimmedName || `Writing Sample ${existingCount + 1}`,
    content: content.trim(),
    savedAt: new Date().toISOString(),
  };
}

export function formatToneMemoryTimestamp(savedAt: string) {
  return new Date(savedAt).toLocaleString(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  });
}
