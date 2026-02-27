export interface HistoryItem {
  input: string;
  output: number | string;
}

export interface HistoryManager {
  add(input: string, output: number | string): void;
  getAll(): HistoryItem[];
  clear(): void;
}