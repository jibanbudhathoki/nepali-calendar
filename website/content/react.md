## Install in a React project

Use an existing React app with a bundler such as Vite. Install the library and import its stylesheet once.

```bash
npm i np-calendar@VERSION
```

## Render the calendar

The web entry point uses DOM controls. Store the returned BS date and use the corresponding AD value when sending data to a Gregorian API.

```tsx
import { useState } from 'react'
import { NepaliCalendar, iso, type CivilDate } from 'np-calendar/react'
import 'np-calendar/styles.css'

export default function Booking() {
  const [value, setValue] = useState<CivilDate | null>(null)
  return (
    <>
      <NepaliCalendar
        value={value}
        language="ne"
        showEnglishDate
        onDateSelect={({ bs, ad }) => {
          setValue(bs)
          console.log(iso(ad))
        }}
      />
      <output>{value ? iso(value) : 'Choose a date'}</output>
    </>
  )
}
```

## Keyboard navigation

Use arrow keys to move between dates and Enter or Space to select one. Click the month title to jump directly to a month and year.
