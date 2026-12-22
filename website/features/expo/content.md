## Set up Expo

Start in an existing Expo project. Install the calendar and launch the development server.

```bash
npm i np-calendar@VERSION
npx expo start
```

## Add a date picker

Place this component in App.tsx or an Expo Router screen. Choose a day in the picker to update the label below it.

```tsx
import { useState } from 'react'
import { View, Text } from 'react-native'
import { NepaliDatePicker } from 'np-calendar'
import { iso } from 'np-calendar/core'

export default function App() {
  const [date, setDate] = useState('Choose a date')
  return (
    <View style={{ padding: 24 }}>
      <NepaliDatePicker onChange={({ bs }) => setDate(iso(bs))} />
      <Text>{date}</Text>
    </View>
  )
}
```

## Check on a device

Open the screen on Android or iOS in a compatible Expo client. If digits appear as boxes, use a system font with Devanagari support.
