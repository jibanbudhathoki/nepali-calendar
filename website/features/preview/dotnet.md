## Blazor

The selection uses BsDate in both views. Read its Gregorian date through the AD property shown below. Use the platform dialog or sheet for a modal layout.

```bash
git clone -b v2.0.2-development https://github.com/jibanbudhathoki/nepali-calendar.git
dotnet add reference nepali-calendar/dotnet/NepaliCalendar/NepaliCalendar.csproj
```

```razor
@using NepaliCalendar
@rendermode InteractiveServer
<EnglishDatePicker @bind-Value="days" Switchable="true" Mode="SelectionMode.Range" />
@code { private BsDate[] days = []; }
```
