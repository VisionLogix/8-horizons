import type { JournalEntry } from "@/types/journal";

export const journalStorageKey = "eightHorizonsJournalEntries";

export function readJournalEntries() {
  try {
    const stored = localStorage.getItem(journalStorageKey);
    return stored ? (JSON.parse(stored) as JournalEntry[]) : [];
  } catch {
    return [];
  }
}

export function writeJournalEntries(entries: JournalEntry[]) {
  localStorage.setItem(journalStorageKey, JSON.stringify(entries));
}
