export type SavedSentence = {
  id: string;
  text: string;
  createdAt: string; // ISO
};

const KEY = "signsense-history";

export const loadHistory = (): SavedSentence[] => {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return seed();
    const parsed = JSON.parse(raw) as SavedSentence[];
    return parsed;
  } catch {
    return [];
  }
};

export const saveHistory = (items: SavedSentence[]) => {
  localStorage.setItem(KEY, JSON.stringify(items));
};

export const addSentence = (text: string): SavedSentence[] => {
  const items = loadHistory();
  const next = [
    { id: crypto.randomUUID(), text, createdAt: new Date().toISOString() },
    ...items,
  ].slice(0, 100);
  saveHistory(next);
  return next;
};

export const removeSentence = (id: string): SavedSentence[] => {
  const next = loadHistory().filter((s) => s.id !== id);
  saveHistory(next);
  return next;
};

const seed = (): SavedSentence[] => {
  const now = Date.now();
  const items: SavedSentence[] = [
    { id: crypto.randomUUID(), text: "HELLO HOW ARE YOU", createdAt: new Date(now - 1000 * 60 * 12).toISOString() },
    { id: crypto.randomUUID(), text: "THANK YOU", createdAt: new Date(now - 1000 * 60 * 60 * 3).toISOString() },
    { id: crypto.randomUUID(), text: "NICE TO MEET YOU", createdAt: new Date(now - 1000 * 60 * 60 * 26).toISOString() },
  ];
  saveHistory(items);
  return items;
};
