# SwiftUI for iOS

In Xcode choose File → Add Package Dependencies. Paste https://github.com/jibanbudhathoki/nepali-calendar.git and select branch v2.0.1-development. Add the NepaliCalendar product to an iOS 16+ target. Swift Package Manager reads the manifest at the repository root.

```swift
import SwiftUI
import NepaliCalendar

struct LeaveRequest: View {
    @State private var dates: [BsDate] = []
    @State private var birthday: BsDate?
    var body: some View {
        ScrollView {
            NepaliDatePicker(date: $birthday, nepali: true)
            NepaliCalendar(selection: $dates, initial: BsDate(2083,1,1),
                mode: .range, showHolidays: true,
                disabled: { $0.weekday == 6 })
            ForEach(dates, id: \.self) { Text($0.format()) }
        }
    }
}
```

Use .single, .multiple or .range. Set bounds, weekly, nepali, showAD, events and dayBuilder for custom views. Day builders return AnyView. Supply the calendar in a ScrollView on small screens. BsDate.parse("२०८३-१-१") returns an optional date. Its ad property uses UTC midnight. BsDate(ad:) interprets the UTC date. Use BsDate.today() for Nepal time. Invalid and unsupported dates return nil.

Run `swift test` from the repository root. The nested ios manifest supports local development and the simulator build.
