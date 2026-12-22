import { useRef, useEffect } from "react";
import { NepaliCalendar } from "./index";
import { themeProps } from "../../themes";
import type { SingleDateProps } from "../../../types/calendar";
export function NepaliCalendarSheet({
  visible,
  onClose,
  onDateSelect,
  ...props
}: SingleDateProps & { visible: boolean; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = dialog.current;
    if (!el || !visible) return;
    el.showModal();
    const before = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      el.close();
      document.body.style.overflow = before;
    };
  }, [visible]);
  const ne = props.language === "ne";
  return (
    <dialog
      ref={dialog}
      className="nc nc-sheet"
      {...themeProps(props)}
      aria-label={ne ? "मिति छान्नुहोस्" : "Select date"}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div>
        <button type="button" className="nc-close" onClick={onClose}>
          {ne ? "बन्द गर्नुहोस्" : "Close"}
        </button>
        {visible && (
          <NepaliCalendar
            {...props}
            onDateSelect={(d) => {
              onDateSelect?.(d);
              onClose();
            }}
          />
        )}
      </div>
    </dialog>
  );
}
