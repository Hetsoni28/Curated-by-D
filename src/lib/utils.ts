import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Lower-cases only the first letter, for using a phrase mid-sentence ("BTS" stays "BTS"). */
export const lowerFirst = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
