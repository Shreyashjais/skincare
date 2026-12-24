import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

export function useJsEnabled() {
  return useSyncExternalStore(subscribe, () => true, () => false);
}