import Foundation

private let offsets: [Int] = {
    let digits = Array(Table.lengths)
    var result = [0]
    for i in stride(from: 0, to: digits.count, by: 2) {
        result.append(result.last! + Int(String(digits[i...i+1]))!)
    }
    return result
}()
private let gregorian: Calendar = {
    var c = Calendar(identifier: .gregorian)
    c.timeZone = TimeZone(secondsFromGMT: 0)!
    return c
}()
private let epoch = gregorian.date(from: DateComponents(year: 1943, month: 4, day: 14))!
private let listings = Dictionary(grouping: Table.listings
    .flatMap { $0.components(separatedBy: "~") }
    .map { $0.components(separatedBy: "|") }, by: { $0[0] })
private let observances = Table.holidays.components(separatedBy: "~").map { $0.components(separatedBy: "|") }

func digits(_ value: String, _ nepali: Bool) -> String {
    guard nepali else { return value }
    let symbols = Array("०१२३४५६७८९")
    return String(value.map { c in c.isASCII && c.isNumber ? symbols[c.wholeNumberValue!] : c })
}

public struct BsDate: Hashable, Comparable, CustomStringConvertible {
    public let year, month, day: Int
    public static let minimum = BsDate(2000,1,1)!
    public static let maximum = BsDate(2100,12,31)!
    public init?(_ year: Int, _ month: Int, _ day: Int) {
        guard let count = Self.daysInMonth(year,month), day > 0, day <= count else { return nil }
        self.year = year
        self.month = month
        self.day = day
    }
    public static func daysInMonth(_ year: Int, _ month: Int) -> Int? {
        guard (2000...2100).contains(year), (1...12).contains(month) else { return nil }
        let i = (year - 2000) * 12 + month - 1
        return offsets[i+1] - offsets[i]
    }
    public var ordinal: Int { offsets[(year - 2000)*12 + month - 1] + day - 1 }
    public var weekday: Int { (ordinal + 3) % 7 }
    public var ad: Date { gregorian.date(byAdding: .day, value: ordinal, to: epoch)! }
    public var description: String { String(format: "%04d-%02d-%02d",year,month,day) }
    public static func < (lhs: Self, rhs: Self) -> Bool { lhs.ordinal < rhs.ordinal }
    public init?(ordinal: Int) {
        guard ordinal >= 0, ordinal < offsets.last! else { return nil }
        var lo = 0, hi = offsets.count - 1
        while lo + 1 < hi {
            let mid = (lo + hi) / 2
            if offsets[mid] <= ordinal { lo = mid } else { hi = mid }
        }
        self.init(2000 + lo / 12, lo % 12 + 1, ordinal - offsets[lo] + 1)
    }
    /// Interpret a Gregorian instant using its UTC civil date.
    public init?(ad: Date) {
        guard let n = gregorian.dateComponents([.day], from: epoch, to: gregorian.startOfDay(for: ad)).day else { return nil }
        self.init(ordinal: n)
    }
    public static func today(_ now: Date = Date()) -> BsDate? { BsDate(ad: now.addingTimeInterval(20700)) }
    public func adding(days: Int) -> BsDate? {
        guard (-ordinal...Self.maximum.ordinal-ordinal).contains(days) else { return nil }
        return BsDate(ordinal: ordinal + days)
    }
    public func adding(months: Int) -> BsDate? {
        guard (-1211...1211).contains(months) else { return nil }
        let i = (year-2000)*12+month-1+months
        guard (0...1211).contains(i) else { return nil }
        let y = 2000+i/12, m = i%12+1
        return BsDate(y,m,min(day,Self.daysInMonth(y,m)!))
    }
    public static func months(_ nepali: Bool) -> [String] { (nepali ? Table.nepali : Table.english).components(separatedBy: " ") }
    public func format(nepali: Bool = false) -> String {
        digits("\(day) \(Self.months(nepali)[month-1]) \(year)",nepali)
    }
    public func calendarObservances(nepali: Bool = false, holidaysOnly: Bool = false) -> [String] {
        (listings[String(ordinal)] ?? []).filter { !holidaysOnly || $0[3] == "1" }.map { $0[nepali ? 2 : 1] }
    }
    public func holidays(nepali: Bool = false) -> [String] {
        observances.filter { $0[0] == String(ordinal) }.map { $0[nepali ? 2 : 1] }
    }
    public static func parse(_ input: String) -> BsDate? {
        let raw = String(input.trimmingCharacters(in: .whitespacesAndNewlines).map { c in
            "०१२३४५६७८९".contains(c) ? Character(String(c.wholeNumberValue!)) : c
        })
        guard raw.range(of: #"^[0-9]{4}([-/.])[0-9]{1,2}\1[0-9]{1,2}$"#, options: .regularExpression) != nil else { return nil }
        let fields = raw.split { "-/.".contains($0) }.compactMap { Int($0) }
        return fields.count == 3 ? BsDate(fields[0],fields[1],fields[2]) : nil
    }
    public func grid(weekly: Bool = false) -> [BsDate?] {
        let first = weekly ? self : BsDate(year,month,1)!
        let count = weekly ? 7 : ((first.weekday + Self.daysInMonth(year,month)! + 6)/7)*7
        return (0..<count).map { i in
            guard let d = first.adding(days: i-first.weekday), weekly || d.month == month else { return nil }
            return d
        }
    }
}

extension BsDate {
    public var adYear: Int { gregorian.component(.year, from: ad) }
    public var adMonth: Int { gregorian.component(.month, from: ad) }
    public var adDay: Int { gregorian.component(.day, from: ad) }
    public var adLabel: String { String(format:"%04d-%02d-%02d",adYear,adMonth,adDay) }
    public func gregorianGrid() -> [BsDate?] {
        let start = gregorian.date(byAdding:.day,value:1-adDay,to:ad)!
        let pad = gregorian.component(.weekday,from:start)-1
        let length = gregorian.range(of:.day,in:.month,for:start)!.count
        return (0..<((pad+length+6)/7*7)).map { i -> BsDate? in
            guard i >= pad && i < pad+length else { return nil }
            return BsDate(ad:start.addingTimeInterval(Double(i-pad)*86400))
        }
    }
    func movingAD(_ delta: Int) -> BsDate {
        let target = gregorian.date(byAdding:.month,value:delta,to:ad)!
        return BsDate(ad:target) ?? (delta < 0 ? .minimum : .maximum)
    }
    static func parseAD(_ input: String) -> BsDate? {
        let parts = input.split(separator:"-",omittingEmptySubsequences:false)
        guard parts.count == 3, let y=Int(parts[0]), let m=Int(parts[1]), let d=Int(parts[2]),
              (1943...2044).contains(y), (1...12).contains(m), (1...31).contains(d),
              let date=gregorian.date(from:DateComponents(year:y,month:m,day:d)),
              let bs=BsDate(ad:date), bs.adLabel == input else { return nil }
        return bs
    }
}
