import { useSyncExternalStore } from "react";

/** Evita portales en SSR sin useEffect + setState. */
export function useClientMounted(): boolean {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
}