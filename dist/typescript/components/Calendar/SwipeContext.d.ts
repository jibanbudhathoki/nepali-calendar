import { type ComponentType, type ReactNode } from "react";
export type SwipeProps = {
    previous: () => void;
    next: () => void;
    canNext: boolean;
    canPrevious: boolean;
    children: ReactNode;
};
export declare const SwipeContext: import("react").Context<ComponentType<SwipeProps> | null>;
//# sourceMappingURL=SwipeContext.d.ts.map