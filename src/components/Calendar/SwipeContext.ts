import { createContext, type ComponentType, type ReactNode } from "react";
export type SwipeProps = {
  previous: () => void;
  next: () => void;
  canNext: boolean;
  canPrevious: boolean;
  children: ReactNode;
};
export const SwipeContext = createContext<ComponentType<SwipeProps> | null>(
  null,
);
