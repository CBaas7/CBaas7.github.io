import { useThree } from "@react-three/fiber";
import { useEffect, useSyncExternalStore } from "react";

const query = "(max-width: 899px)";
function subscribe(refresh: () => void) {
  const media = window.matchMedia(query);
  media.addEventListener("change", refresh);
  return () => media.removeEventListener("change", refresh);
}

export function useSceneDpr(): [number, number] {
  const compact = useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => false);
  return [1, compact ? 1.2 : 1.5];
}

// The scroll handlers update refs outside React. Wake only the visible renderer.
export default function SceneFrames() {
  const invalidate = useThree(state => state.invalidate);
  useEffect(() => {
    const refresh = () => invalidate();
    refresh();
    window.addEventListener("scroll", refresh, { passive: true });
    window.addEventListener("resize", refresh);
    return () => {
      window.removeEventListener("scroll", refresh);
      window.removeEventListener("resize", refresh);
    };
  }, [invalidate]);
  return null;
}
