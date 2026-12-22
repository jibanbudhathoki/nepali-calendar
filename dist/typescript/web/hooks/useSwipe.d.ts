import { type PointerEvent } from "react";
export declare const SwipeContext: import("react").Context<boolean>;
export declare function useSwipe(move: (direction: number) => void): {
    onPointerDown(e: PointerEvent): void;
    onPointerCancel(): void;
    onPointerUp(e: PointerEvent): void;
    onClickCapture(e: React.MouseEvent): void;
};
//# sourceMappingURL=useSwipe.d.ts.map