## Build your own controls

Use `useNepaliDatePicker` for a custom year, month and day picker. The hook supplies labels, available values and disabled options. Keep the selected BS date in your form.

```tsx
import { useNepaliDatePicker } from 'np-calendar/react'

export function CustomPicker() {
  const { fields, labels, choose } = useNepaliDatePicker({
    language: 'ne',
    onChange: ({ bs }) => console.log(bs),
  })
  return <div>
    {fields.map(({ part, value, options }) => (
      <select key={part} aria-label={labels[part]} value={value ?? ''}
        onChange={e => choose(part, Number(e.target.value))}>
        <option value="" disabled>{labels[part]}</option>
        {options.map(o => (
          <option key={o.value} value={o.value} disabled={o.disabled}>
            {o.label}
          </option>
        ))}
      </select>
    ))}
  </div>
}
```

## Replace a day cell

Keep the outer button and its keyboard behavior. Return only the inner content. Import the stylesheet once for the default grid layout.

```tsx
import { NepaliCalendar } from 'np-calendar/react'

export function CustomGrid() {
  return <NepaliCalendar renderDay={({ date, isSelected }) => (
    <span style={{ fontWeight: isSelected ? 800 : 400 }}>
      {date.bs.day}
    </span>
  )} />
}
```

## Adapt to mobile

Import the hook from `np-calendar` in React Native. Render each option with a Pressable, pass through its disabled state and call `choose(part, option.value)` on press. For a complete custom grid use `useNepaliCalendar`.
