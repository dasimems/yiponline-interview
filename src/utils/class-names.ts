import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function navContainerClassName(...inputs: ClassValue[]) {
  return twMerge(clsx("pb-[6.2rem]", inputs));
}
