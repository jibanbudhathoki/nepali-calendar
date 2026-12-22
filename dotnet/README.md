# C# and Blazor

Use a .NET 8 ASP.NET Core or Blazor Web App with the ASP.NET Core shared framework. Build the development package with `dotnet pack dotnet/NepaliCalendar -c Release -o packages` from the repository root. Run from your app directory.

```sh
dotnet add package JibanBudhathoki.NepaliCalendar --version 2.0.1 --source ./packages
```

Use an interactive server render mode and include the generated app.styles.css stylesheet for isolated styles. In a Razor page use the following.

```razor
@using NepaliCalendar
@rendermode InteractiveServer

<CalendarPicker @bind-Value="dates" Mode="SelectionMode.Range"
                ShowHolidays="true" Nepali="true" />
@foreach (var date in dates) {
    <p>@date.Format() → @date.Ad</p>
}

@code {
    private BsDate[] dates = [];
}
```

Set Weekly, Popup, Min, Max, ShowAd, Disabled or Events. Supply a DayTemplate for custom day cells. Bind Value to a BsDate array in all three modes. Popup shows a bottom panel. For conversion use BsDate.Parse("२०८३-१-१") or BsDate.FromAd(new DateOnly(2026,4,14)). The Ad property is a DateOnly. Run `dotnet run --project dotnet/Tests` for conversion and rendering checks and `dotnet pack dotnet/NepaliCalendar -c Release` to build a local archive.
