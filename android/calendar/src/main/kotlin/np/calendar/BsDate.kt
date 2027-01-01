package np.calendar

import java.time.LocalDate
import java.time.ZoneId
import java.time.temporal.ChronoUnit
import java.util.Locale

private val offsets = Table.lengths.chunked(2).runningFold(0) { n, s -> n + s.toInt() }
private val epoch = LocalDate.of(1943, 4, 14)
private val holidays = Table.holidays.split('~').map { it.split('|') }

private val listings by lazy {
    Table.listings.flatMap { it.split('~') }.map { it.split('|') }.groupBy { it[0].toInt() }
}

internal fun digits(value: String, ne: Boolean) =
    if (!ne) value else value.map { if (it in '0'..'9') '०' + (it - '0') else it }.joinToString("")

data class BsDate(val year: Int, val month: Int, val day: Int) : Comparable<BsDate> {
    init { require(day in 1..daysInMonth(year, month)) }
    val ordinal get() = offsets[(year - 2000) * 12 + month - 1] + day - 1
    val weekday get() = (ordinal + 3) % 7
    val ad: LocalDate get() = epoch.plusDays(ordinal.toLong())
    override fun compareTo(other: BsDate) = ordinal.compareTo(other.ordinal)
    override fun toString() = String.format(Locale.ROOT, "%04d-%02d-%02d", year, month, day)
    fun addDays(n: Int) = fromOrdinal(Math.addExact(ordinal, n))
    fun addMonths(n: Int): BsDate {
        val i = Math.addExact((year - 2000) * 12 + month - 1, n)
        require(i in 0..1211)
        val y = i / 12 + 2000
        val m = i % 12 + 1
        return BsDate(y, m, minOf(day, daysInMonth(y, m)))
    }
    fun format(ne: Boolean = false) = digits("$day ${months(ne)[month-1]} $year", ne)
    fun observances(ne: Boolean = false, holidaysOnly: Boolean = false) =
        listings[ordinal].orEmpty().filter { !holidaysOnly || it[3] == "1" }.map { it[if (ne) 2 else 1] }
    fun holidays(ne: Boolean = false) = holidays.filter { it[0] == ordinal.toString() }.map { it[if (ne) 2 else 1] }
    fun gregorianGrid(): List<BsDate?> {
        val start = ad.withDayOfMonth(1)
        val pad = start.dayOfWeek.value % 7
        return List((pad + start.lengthOfMonth() + 6) / 7 * 7) { i ->
            val date = start.plusDays((i-pad).toLong())
            if (date.month == start.month && date in min.ad..max.ad) fromAd(date) else null
        }
    }
    fun grid(weekly: Boolean = false): List<BsDate?> {
        val first = if (weekly) this else copy(day = 1)
        val start = first.ordinal - first.weekday
        val count = if (weekly) 7 else ((first.weekday + daysInMonth(year,month) + 6) / 7) * 7
        return List(count) { i ->
            (start + i).takeIf { it in 0 until offsets.last() }?.let { fromOrdinal(it) }?.takeIf { weekly || it.month == month }
        }
    }
    companion object {
        val min = BsDate(2000,1,1)
        val max = BsDate(2100,12,31)
        fun months(ne: Boolean) = (if (ne) Table.nepali else Table.english).split(' ')
        fun daysInMonth(y: Int, m: Int): Int {
            require(y in 2000..2100 && m in 1..12)
            val i = (y - 2000) * 12 + m - 1
            return offsets[i+1] - offsets[i]
        }
        fun fromOrdinal(n: Int): BsDate {
            require(n in 0 until offsets.last())
            val i = offsets.binarySearch(n).let { if (it < 0) -it - 2 else it }
            return BsDate(2000 + i / 12, i % 12 + 1, n - offsets[i] + 1)
        }
        fun fromAd(ad: LocalDate) = fromOrdinal(Math.toIntExact(ChronoUnit.DAYS.between(epoch, ad)))
        fun today() = fromAd(LocalDate.now(ZoneId.of("Asia/Kathmandu")))
        fun parse(s: String): BsDate? {
            val raw = s.trim().map { if (it in '०'..'९') '0' + (it - '०') else it }.joinToString("")
            val m = Regex("""([0-9]{4})([-/.])([0-9]{1,2})\2([0-9]{1,2})""").matchEntire(raw)?.groupValues ?: return null
            return runCatching { BsDate(m[1].toInt(),m[3].toInt(),m[4].toInt()) }.getOrNull()
        }
    }
}
