import { digits, formatBS, iso, ordinal, type Language } from "../../../core";
import type { DayState, CalendarProps } from "../../../types/calendar";
export function Day({
  gregorian,
  state,
  lang,
  showAD,
  saturday,
  renderDay,
  select,
  active,
}: {
  gregorian?: boolean;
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
    gregorian ? iso(ad) : formatBS(bs, lang),
    ...(showAD ? [gregorian ? formatBS(bs, lang) : iso(ad)] : []),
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
          <b>{digits(gregorian ? ad.day : bs.day, lang)}</b>
          {showAD && <small>{gregorian ? digits(bs.day, lang) : ad.day}</small>}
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
