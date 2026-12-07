"use client";

import { useSyncExternalStore } from "react";
import {
  shouldReduceMotion,
  subscribeMotionPreference,
} from "@/lib/motion-preference";

export function useReducedMotion() {
  return useSyncExternalStore(
    subscribeMotionPreference,
    shouldReduceMotion,
    () => false,
  );
}
