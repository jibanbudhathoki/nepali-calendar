## Customize day cells

Use React Native Text for day content. The surrounding control retains selection behavior.

```tsx
import { Text } from 'react-native'
import { NepaliCalendar } from 'np-calendar'

export function CustomCalendar() {
  return <NepaliCalendar renderDay={({ date, isSelected }) => (
    <Text style={{ color: isSelected ? 'white' : 'black' }}>
      {date.bs.day}
    </Text>
  )} />
}
```

## Customize navigation

Use the hook for a separate month header. The days array includes empty cells for weekday alignment.

```tsx
import { Button, Text, View } from 'react-native'
import { useNepaliCalendar } from 'np-calendar'

export function MonthHeader() {
  const nav = useNepaliCalendar()
  return <View>
    <Button title="Previous" disabled={!nav.canPrevious} onPress={nav.previousMonth} />
    <Text>{nav.month} / {nav.year}</Text>
    <Button title="Next" disabled={!nav.canNext} onPress={nav.nextMonth} />
  </View>
}
```
