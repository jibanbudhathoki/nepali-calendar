import XCTest
@testable import NepaliCalendar

final class CalendarTests: XCTestCase {
    func testConversion() {
        let first = BsDate.minimum.ad
        for n in 0..<36890 {
            let ad = first.addingTimeInterval(Double(n)*86400)
            let d = BsDate(ad:ad)!
            XCTAssertEqual(d.ordinal,n)
            XCTAssertEqual(d.ad,ad)
            if d.adDay == 1 || n == 0 { XCTAssertEqual(d.gregorianGrid().compactMap{$0}.first,d) }
            if d.day == 1 { XCTAssertEqual(d.grid().compactMap{$0}.count, BsDate.daysInMonth(d.year,d.month)) }
        }
        XCTAssertEqual(BsDate.parse("२०८३-०१-०१")?.holidays().first,"Nepali New Year")
        XCTAssertEqual(BsDate.parse("2083-01-01")?.calendarObservances().count, 3)
        XCTAssertNil(BsDate.parse("2083-04-32"))
        XCTAssertNil(BsDate.maximum.adding(days:1))
    }
}
