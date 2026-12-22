import { digits, formatBS, iso, ordinal, type Language } from "../../../core";
import type { DayState, CalendarProps } from "../../../types/calendar";
export function Day({
  state,
  lang,
  showAD,
  saturday,
  renderDay,
  select,
  active,
}: {
  state: DayState;
  lang: Language;
  showAD: boolean;
  saturday: boolean;
  active: boolean;
  renderDay: CalendarProps["renderDay"];
  select: () => void;
}) {
  const {
    date: { bs, ad },
    isToday,
    isSelected,
    inRange,
    events,
    disabled,
  } = state;
  const label = [
    formatBS(bs, lang),
    ...(showAD ? [iso(ad)] : []),
    ...events.map((e) => e.title),
  ].join(", ");
  return (
    <button
      type="button"
      className="nc-day"
      tabIndex={active ? 0 : -1}
      data-day={ordinal(bs)}
      data-range={inRange || undefined}
      data-sat={saturday || undefined}
      aria-current={isToday ? "date" : undefined}
      aria-pressed={isSelected}
      aria-label={label}
      title={label}
      disabled={disabled}
      onClick={select}
    >
      {renderDay ? (
        renderDay(state)
      ) : (
        <>
          <b>{digits(bs.day, lang)}</b>
          {showAD && <small>{ad.day}</small>}
          <span className="nc-dots" aria-hidden>
            {events.slice(0, 3).map((e, i) => (
              <i
                key={i}
                style={{
                  background: isSelected
                    ? "currentColor"
                    : (e.color ?? "var(--nc-accent)"),
                }}
              />
            ))}
          </span>
        </>
      )}
    </button>
  );
}
