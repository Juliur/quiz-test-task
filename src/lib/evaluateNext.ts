import { NextConfig } from "../types/quiz";

export function evaluateNext(
  next: NextConfig,
  getNextPageId: <T>(k: string) => T | undefined
): string {
  if (next.type === "fixed") return next.nextPageId;

  const value = getNextPageId<string>(next.answerId);
  if (value && next.branches[value] != null) return next.branches[value];

  return next.default ?? "";
}
