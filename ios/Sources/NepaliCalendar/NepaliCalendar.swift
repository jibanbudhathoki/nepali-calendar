import SwiftUI

public enum SelectionMode { case single, multiple, range }

public struct NepaliCalendar: View {
    @Binding private var selection: [BsDate]
    @State private var anchor: BsDate
    @State private var input = ""
    @State private var invalid = false
    @State private var isAD: Bool
    private let switchable: Bool
    private var year: Int { isAD ? anchor.adYear : anchor.year }
    private var month: Int { isAD ? anchor.adMonth : anchor.month }
    private var years: ClosedRange<Int> {
        isAD ? bounds.lowerBound.adYear...bounds.upperBound.adYear : bounds.lowerBound.year...bounds.upperBound.year
    }
    private var names: [String] {
        if !isAD { return BsDate.months(nepali) }
        return (nepali ? "जनवरी फेब्रुअरी मार्च अप्रिल मे जुन जुलाई अगस्ट सेप्टेम्बर अक्टोबर नोभेम्बर डिसेम्बर" : "January February March April May June July August September October November December").components(separatedBy:" ")
    }
    private let mode: SelectionMode
    private let bounds: ClosedRange<BsDate>
    private let nepali, weekly, showAD, showHolidays: Bool
    private let events: [BsDate:[String]]
    private let disabled: (BsDate)->Bool
    private let dayBuilder: ((BsDate,Bool,[String])->AnyView)?

    public init(selection: Binding<[BsDate]>, initial: BsDate? = nil,
                mode: SelectionMode = .single, bounds: ClosedRange<BsDate> = BsDate.minimum...BsDate.maximum,
                nepali: Bool = false, weekly: Bool = false, showAD: Bool = true, showHolidays: Bool = false,
                gregorian: Bool = false, switchable: Bool = false,
                events: [BsDate:[String]] = [:], disabled: @escaping (BsDate)->Bool = { _ in false },
                dayBuilder: ((BsDate,Bool,[String])->AnyView)? = nil) {
        _isAD = State(initialValue:gregorian)
        self.switchable = switchable
        _selection = selection
        let start = initial ?? selection.wrappedValue.first ?? BsDate.today() ?? bounds.upperBound
        _anchor = State(initialValue: max(bounds.lowerBound,min(bounds.upperBound,start)))
        self.mode = mode
        self.bounds = bounds
        self.nepali = nepali
        self.weekly = weekly
        self.showAD = showAD
        self.showHolidays = showHolidays
        self.events = events
        self.disabled = disabled
        self.dayBuilder = dayBuilder
    }
    private func titles(_ d: BsDate) -> [String] {
        (events[d] ?? []) + (showHolidays ? d.holidays(nepali: nepali) : [])
    }
    private func go(_ d: BsDate) { anchor = min(bounds.upperBound,max(bounds.lowerBound,d)) }
    private func step(_ n: Int) {
        if isAD && !weekly { go(anchor.movingAD(n)); return }
        withAnimation { go(weekly ? anchor.adding(days: n*7) ?? (n<0 ? .minimum : .maximum) : anchor.adding(months:n) ?? anchor) }
    }
    private func pick(_ d: BsDate) {
        guard bounds.contains(d), !disabled(d) else { return }
        switch mode {
        case .single: selection = [d]
        case .range: selection = selection.count == 1 ? (selection + [d]).sorted() : [d]
        case .multiple: selection = selection.contains(d) ? selection.filter { $0 != d } : (selection + [d]).sorted()
        }
        go(d)
    }
    @ViewBuilder private func cell(_ d: BsDate) -> some View {
        let active = selection.contains(d)
        let inside = mode == .range && selection.count == 2 && selection[0] < d && d < selection[1]
        let labels = titles(d)
        Button { pick(d) } label: {
            Group {
                if let custom = dayBuilder { custom(d,active,labels) }
                else {
                    VStack(spacing: 1) {
                        Text(digits(String(isAD ? d.adDay : d.day),nepali)).bold()
                        if showAD { Text(String(isAD ? d.day : d.adDay)).font(.caption2) }
                        if !labels.isEmpty { Circle().frame(width: 5,height: 5) }
                    }
                }
            }
            .frame(maxWidth: .infinity,minHeight: 44)
            .foregroundColor(active ? .white : d.weekday == 6 ? .red : .primary)
            .background(Color.accentColor.opacity(active ? 1 : inside ? 0.18 : 0),in: RoundedRectangle(cornerRadius: 9))
            .overlay(RoundedRectangle(cornerRadius: 9).stroke(d == BsDate.today() ? Color.accentColor : Color.clear))
        }
        .buttonStyle(.plain)
        .accessibilityLabel(([isAD ? d.adLabel : d.format(nepali:nepali)] + labels).joined(separator:", "))
        .accessibilityAddTraits(active ? .isSelected : [])
        .disabled(!bounds.contains(d) || disabled(d))
    }
    private var header: some View {
        HStack {
            Button("‹") { step(-1) }
            Picker("Month", selection: Binding(get: {month},set:{ go(isAD ? anchor.movingAD($0-month) : BsDate(year,$0,1)!) })) {
                ForEach(1..<13,id: \.self) { i in Text(names[i-1]).tag(i) }
            }
            Picker("Year",selection:Binding(get:{year},set:{ go(isAD ? anchor.movingAD(($0-year)*12) : BsDate($0,month,1)!) })) {
                ForEach(years,id: \.self) { y in Text(digits(String(y),nepali)).tag(y) }
            }
            Button("›") { step(1) }
        }.pickerStyle(.menu).labelsHidden()
    }
    public var body: some View {
        let days = isAD && !weekly ? anchor.gregorianGrid() : anchor.grid(weekly:weekly)
        VStack {
            if switchable {
                Picker(nepali ? "पात्रो" : "Calendar",selection:$isAD) {
                    Text("BS").tag(false)
                    Text("AD").tag(true)
                }.pickerStyle(.segmented).onChange(of:isAD) { _ in input="";invalid=false }
            }
            header
            LazyVGrid(columns:Array(repeating:GridItem(.flexible(),spacing:2),count:7)) {
                ForEach((nepali ? Table.weekNe : Table.weekEn).components(separatedBy:" "),id: \.self) { Text($0).font(.caption) }
                ForEach(days.indices,id: \.self) { i in
                    if let d = days[i] { cell(d) } else { Color.clear.frame(height:44) }
                }
            }.simultaneousGesture(DragGesture(minimumDistance:35).onEnded { value in
                if abs(value.translation.width) > abs(value.translation.height) { step(value.translation.width < 0 ? 1 : -1) }
            })
            Button(nepali ? "आज" : "Today") { if let d = BsDate.today() { go(d) } }
            ForEach(selection,id: \.self) { d in
                if !titles(d).isEmpty { Text(titles(d).joined(separator:", ")) }
            }
            TextField("YYYY-MM-DD",text:$input).textFieldStyle(.roundedBorder).onSubmit {
                guard let d = (isAD ? BsDate.parseAD(input) : BsDate.parse(input)),bounds.contains(d),!disabled(d) else { invalid=true; return }
                invalid=false
                pick(d)
            }
            if invalid { Text(nepali ? "अमान्य मिति" : "Invalid date").foregroundColor(.red) }
        }
    }
}
public struct NepaliDatePicker: View {
    @Binding var date: BsDate?
    @State private var open = false
    let nepali: Bool
    public init(date: Binding<BsDate?>, nepali: Bool = false) { _date = date; self.nepali = nepali }
    public var body: some View {
        Button(date?.format(nepali:nepali) ?? (nepali ? "मिति छान्नुहोस्" : "Choose date")) { open = true }
        .sheet(isPresented:$open) {
            ScrollView {
                NepaliCalendar(selection:Binding(get:{date.map { [$0] } ?? []},set:{date=$0.first;open=false}),nepali:nepali).padding()
            }.presentationDetents([.large])
        }
    }
}

public typealias NeplaiDatePicker = NepaliDatePicker

public struct EnglishDatePicker: View {
    @Binding private var date: BsDate?
    @State private var open = false
    private let nepali: Bool
    public init(date: Binding<BsDate?>, nepali: Bool = false) { _date = date; self.nepali = nepali }
    public var body: some View {
        Button(date?.adLabel ?? (nepali ? "मिति छान्नुहोस्" : "Choose date")) { open=true }
            .sheet(isPresented:$open) {
                ScrollView {
                    NepaliCalendar(selection:Binding(get:{date.map { [$0] } ?? []},set:{date=$0.first;open=false}),nepali:nepali,gregorian:true).padding()
                }
            }
    }
}
