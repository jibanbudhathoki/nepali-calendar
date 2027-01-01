## SwiftUI

The selection uses BsDate in both views. Read its Gregorian date through the AD property shown below. Use the platform dialog or sheet for a modal layout.

```swift
// Swift Package Manager
.package(url: "https://github.com/jibanbudhathoki/nepali-calendar.git", branch: "v2.0.2-development")
```

```swift
import SwiftUI
import NepaliCalendar
struct Booking: View {
    @State private var date: BsDate?
    @State private var dates: [BsDate] = []
    var body: some View {
        VStack {
            EnglishDatePicker(date: $date)
            NeplaiDatePicker(date: $date)
            NepaliCalendar(selection: $dates, mode: .range, switchable: true)
        }
    }
}
```
