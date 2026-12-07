const query = "(prefers-reduced-motion: reduce)";

export function shouldReduceMotion() {
  return (
    window.matchMedia(query).matches &&
    document.documentElement.dataset.motion !== "full"
  );
}

export function subscribeMotionPreference(update: () => void) {
  const media = window.matchMedia(query);
  media.addEventListener("change", update);
  return () => media.removeEventListener("change", update);
}
