import { createContext, useContext, useRef, type PointerEvent } from "react";

export const SwipeContext = createContext(true);

export function useSwipe(move: (direction: number) => void) {
  const enabled = useContext(SwipeContext);
  const start = useRef<{ x: number; y: number; id: number } | null>(null);
  const blockClick = useRef(0);
  return {
    onPointerDown(e: PointerEvent) {
      if (!enabled || !e.isPrimary || e.button !== 0) return;
      blockClick.current = 0;
      start.current = { x: e.clientX, y: e.clientY, id: e.pointerId };
    },
    onPointerCancel() {
      start.current = null;
    },
    onPointerUp(e: PointerEvent) {
      const p = start.current;
      start.current = null;
      if (!p || p.id !== e.pointerId) return;
      const x = e.clientX - p.x,
        y = e.clientY - p.y;
      if (Math.abs(x) >= 48 && Math.abs(x) > 1.6 * Math.abs(y)) {
        blockClick.current = Date.now() + 400;
        move(x < 0 ? 1 : -1);
      }
    },
    onClickCapture(e: React.MouseEvent) {
      if (e.detail && Date.now() < blockClick.current) {
        e.preventDefault();
        e.stopPropagation();
      }
    },
  };
}
