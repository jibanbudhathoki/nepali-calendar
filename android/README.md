# Kotlin for Android

Use an Android app with minSdk 26 or later and JDK 17. Download calendar-release.aar from the GitHub release into app/libs. Add this to the dependencies block in app/build.gradle.kts and sync Gradle.

```kotlin
implementation(files("libs/calendar-release.aar"))
```

In an Activity, import np.calendar.* and use a native view. Place the calendar in a ScrollView on compact screens.

```kotlin
val calendar = NepaliCalendarView(this).apply {
    mode = Selection.RANGE
    nepali = true
    showHolidays = true
    events = mapOf(BsDate(2083,1,3) to listOf("Design review"))
    disabled = { it.weekday == 6 }
    onChange = { dates -> println(dates.map { it.ad }) }
    render(BsDate(2083,1,1))
}
setContentView(android.widget.ScrollView(this).apply { addView(calendar) })
```

Selection.SINGLE and Selection.MULTIPLE are also available. Set weekly, minimum, maximum, showEnglishDate, accent or dayBuilder and call render() after configuration. Use select(date) and reset() to update selection. Use NepaliCalendarView.showPicker(this, bottom = true) { date -> println(date.ad) } for a bottom-aligned dialog. Parse with BsDate.parse("२०८३-१-१") and use BsDate.fromAd(java.time.LocalDate.of(2026,4,14)) for conversion.

Build from android with Gradle 8.11.1 and Android SDK 35 using `gradle :calendar:testDebugUnitTest :calendar:assembleRelease`. Distributed under the repository LICENSE and NOTICE.
