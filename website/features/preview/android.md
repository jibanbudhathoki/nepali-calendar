## Android

The selection uses BsDate in both views. Read its Gregorian date through the AD property shown below. Use the platform dialog or sheet for a modal layout.

```bash
git clone -b v2.0.2-development https://github.com/jibanbudhathoki/nepali-calendar.git
cd nepali-calendar/android
gradle :calendar:assembleRelease
# Copy calendar/build/outputs/aar/calendar-release.aar to app/libs
```

```kotlin
// app/build.gradle.kts dependencies
implementation(files("libs/calendar-release.aar"))
```

```kotlin
// In an Activity with import np.calendar.*
val view = EnglishDatePicker(this) {
    switchable = true
    mode = Selection.RANGE
    onChange = { days -> println(days.map { it.ad }) }
}
setContentView(view)
```
