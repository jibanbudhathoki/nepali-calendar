using NepaliCalendar;
using Microsoft.AspNetCore.Components.Web;
using Microsoft.AspNetCore.Components;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Logging;

for (int i=0;i<36890;i++){
    var ad = new DateOnly(1943,4,14).AddDays(i);
    var d = BsDate.FromAd(ad);
    if(d.Ad!=ad || d.Ordinal!=i) throw new Exception(d.ToString());
    if(d.Day==1 && d.Grid().Count(x=>x!=null)!=BsDate.DaysInMonth(d.Year,d.Month)) throw new Exception("grid");
}
var first = BsDate.Parse("२०८३-०१-०१")!;
if(!first.CalendarObservances().Contains("Mesh Sankranti")) throw new Exception("festival");
if(first.Holidays().First()!="Nepali New Year" || BsDate.Parse("2083-04-32")!=null) throw new Exception("parse");
using var services = new ServiceCollection().AddLogging().BuildServiceProvider();
await using var renderer = new HtmlRenderer(services,services.GetRequiredService<ILoggerFactory>());
await renderer.Dispatcher.InvokeAsync(async () => {
    var parameters = ParameterView.FromDictionary(new Dictionary<string,object>{{"Initial",first},{"ShowHolidays",true}});
    var html = (await renderer.RenderComponentAsync<CalendarPicker>(parameters)).ToHtmlString();
    var english = (await renderer.RenderComponentAsync<EnglishDatePicker>(parameters)).ToHtmlString();
    if(!english.Contains("April")) throw new Exception("AD render");
    if(!html.Contains("Baisakh") || !html.Contains("Nepali New Year")) throw new Exception("render");
});
Console.WriteLine("36890 conversions and Blazor rendering passed.");
