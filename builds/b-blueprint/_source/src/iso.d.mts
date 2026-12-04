export interface Space { id: string; tag: string; name: string; level: string; roles: string[]; skills: string[]; note: string }
export const SPACES: Space[];
export const VIEW: { w: number; h: number };
export function cutawaySVG(): string;
