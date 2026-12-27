export type Tone = 'rose' | 'blush' | 'clay' | 'gold';
export function rose(tone: Tone, bloom?: 1 | 2 | 3 | 4, id?: string): string;
export function leaf(x: number, y: number, turn: number, size: number, pale?: boolean): string;
export function place(art: string, x: number, y: number, scale: number, turn?: number): string;
export function stem(d: string, width?: number): string;
