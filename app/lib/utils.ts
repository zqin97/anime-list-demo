import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function objectToURLSearchParams(
  params: Record<string, any>
): URLSearchParams {
  const searchParams = new URLSearchParams();

  for (const key in params) {
    if (Object.prototype.hasOwnProperty.call(params, key)) {
      const value = params[key];

      if (value === null || typeof value === "undefined") {
        continue;
      }

      if (typeof value === "boolean") {
        searchParams.append(key, value.toString());
      }
      //Can pass multiple with a comma as a delimiter
      else if (Array.isArray(value)) {
        searchParams.append(key, value.join(","));
      } else {
        searchParams.append(key, value.toString());
      }
    }
  }

  return searchParams;
}
