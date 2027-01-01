using System.Globalization;
using System.Text.RegularExpressions;

namespace NepaliCalendar;

public sealed record BsDate : IComparable<BsDate>
{
    private static readonly int[] Offsets = BuildOffsets();
    private static readonly DateOnly Epoch = new(1943,4,14);
    private static readonly string[][] Observances = Table.holidays.Split('~').Select(s => s.Split('|')).ToArray();
    public static readonly BsDate Minimum = new(2000,1,1), Maximum = new(2100,12,31);
    public int Year { get; }
    public int Month { get; }
    public int Day { get; }
    public int Ordinal => Offsets[(Year - 2000)*12 + Month - 1] + Day - 1;
    public DateOnly Ad => Epoch.AddDays(Ordinal);
    public DayOfWeek Weekday => Ad.DayOfWeek;

    public BsDate(int year,int month,int day)
    {
        if (day < 1 || day > DaysInMonth(year,month)) throw new ArgumentOutOfRangeException(nameof(day));
        (Year,Month,Day) = (year,month,day);
    }
    private static int[] BuildOffsets()
    {
        int[] result = new int[Table.lengths.Length / 2 + 1];
        for (int i=1; i<result.Length; i++)
            result[i] = result[i-1] + int.Parse(Table.lengths.AsSpan((i-1)*2,2),CultureInfo.InvariantCulture);
        return result;
    }
    public static int DaysInMonth(int year,int month)
    {
        if (year is <2000 or >2100) throw new ArgumentOutOfRangeException(nameof(year));
        if (month is <1 or >12) throw new ArgumentOutOfRangeException(nameof(month));
        int i = (year-2000)*12+month-1;
        return Offsets[i+1]-Offsets[i];
    }
    public static BsDate FromOrdinal(int n)
    {
        if (n<0 || n>=Offsets[^1]) throw new ArgumentOutOfRangeException(nameof(n));
        int i = Array.BinarySearch(Offsets,n);
        if (i<0) i = ~i - 1;
        return new(2000+i/12,i%12+1,n-Offsets[i]+1);
    }
    public int CompareTo(BsDate? other) => other is null ? 1 : Ordinal.CompareTo(other.Ordinal);
    public static BsDate FromAd(DateOnly day) => FromOrdinal(day.DayNumber-Epoch.DayNumber);
    public static BsDate Today() => FromAd(DateOnly.FromDateTime(DateTime.UtcNow.AddMinutes(345)));
    public BsDate AddDays(int n) => FromOrdinal(checked(Ordinal+n));
    public BsDate AddMonths(int n)
    {
        int i = checked((Year-2000)*12+Month-1+n);
        if (i is <0 or >=1212) throw new ArgumentOutOfRangeException(nameof(n));
        int y = 2000+i/12, m = i%12+1;
        return new(y,m,Math.Min(Day,DaysInMonth(y,m)));
    }
    public static string[] Months(bool ne) => (ne ? Table.nepali : Table.english).Split(' ');
    public static string Digits(string s,bool ne) => !ne ? s : new string(s.Select(c => char.IsAsciiDigit(c) ? (char)('०'+c-'0') : c).ToArray());
    public string Format(bool ne=false) => Digits($"{Day} {Months(ne)[Month-1]} {Year}",ne);
    public override string ToString() => FormattableString.Invariant($"{Year:D4}-{Month:D2}-{Day:D2}");
    private static readonly ILookup<int,string[]> Listings = Table.listings
        .SelectMany(s => s.Split('~')).Select(s => s.Split('|'))
        .ToLookup(row => int.Parse(row[0], CultureInfo.InvariantCulture));
    public IEnumerable<string> CalendarObservances(bool ne=false, bool holidaysOnly=false) =>
        Listings[Ordinal].Where(row => !holidaysOnly || row[3]=="1").Select(row => row[ne ? 2 : 1]);
    public IEnumerable<string> Holidays(bool ne=false) => Observances.Where(r => r[0]==Ordinal.ToString(CultureInfo.InvariantCulture)).Select(r=>r[ne?2:1]);
    public static BsDate? Parse(string input)
    {
        var text = new string(input.Trim().Select(c=> c is >= '०' and <= '९' ? (char)('0'+c-'०') : c).ToArray());
        var match = Regex.Match(text,@"^([0-9]{4})([-/.])([0-9]{1,2})\2([0-9]{1,2})$");
        if (!match.Success) return null;
        int Field(int i) => int.Parse(match.Groups[i].Value,CultureInfo.InvariantCulture);
        try { return new(Field(1),Field(3),Field(4)); }
        catch (ArgumentOutOfRangeException) { return null; }
    }
    public IEnumerable<BsDate?> GregorianGrid()
    {
        var start = new DateOnly(Ad.Year,Ad.Month,1);
        int pad = (int)start.DayOfWeek;
        int count = (pad + DateTime.DaysInMonth(start.Year,start.Month) + 6)/7*7;
        for(int i=0;i<count;i++){
            var day=start.AddDays(i-pad);
            yield return day.Month==start.Month && day>=Minimum.Ad && day<=Maximum.Ad ? FromAd(day) : null;
        }
    }
    public IEnumerable<BsDate?> Grid(bool weekly=false)
    {
        var first = weekly ? this : new BsDate(Year,Month,1);
        int start = first.Ordinal - (int)first.Weekday;
        int count = weekly ? 7 : ((int)first.Weekday + DaysInMonth(Year,Month)+6)/7*7;
        for(int i=start; i<start+count; i++){
            var d = i>=0 && i<Offsets[^1] ? FromOrdinal(i) : null;
            yield return weekly || d?.Month == Month ? d : null;
        }
    }
}
public enum SelectionMode { Single, Range, Multiple }
public record DayState(BsDate Date,bool Selected,bool Disabled,IReadOnlyList<string> Events);
