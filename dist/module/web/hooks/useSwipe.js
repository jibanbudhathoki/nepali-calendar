"use strict";

import { createContext, useContext, useRef } from "react";
export const SwipeContext = /*#__PURE__*/createContext(true);
export function useSwipe(move) {
  const enabled = useContext(SwipeContext);
  const start = useRef(null);
  const blockClick = useRef(0);
  return {
    onPointerDown(e) {
      if (!enabled || !e.isPrimary || e.button !== 0) return;
      blockClick.current = 0;
      start.current = {
        x: e.clientX,
        y: e.clientY,
        id: e.pointerId
      };
    },
    onPointerCancel() {
      start.current = null;
    },
    onPointerUp(e) {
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
    onClickCapture(e) {
      if (e.detail && Date.now() < blockClick.current) {
        e.preventDefault();
        e.stopPropagation();
      }
    }
  };
}
//# sourceMappingURL=useSwipe.js.map