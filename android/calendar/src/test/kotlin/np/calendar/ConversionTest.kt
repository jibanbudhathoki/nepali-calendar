package np.calendar
import java.time.LocalDate
import org.junit.Test
import org.junit.Assert.*

class ConversionTest {
    @Test fun conversions() {
        for (n in 0..36889) {
            val ad = LocalDate.of(1943,4,14).plusDays(n.toLong())
            val bs = BsDate.fromAd(ad)
            assertEquals(ad,bs.ad)
            if (ad.dayOfMonth==1 || n==0) assertEquals(ad,bs.gregorianGrid().filterNotNull().first().ad)
            assertEquals(n,bs.ordinal)
            if (bs.day == 1) assertEquals(BsDate.daysInMonth(bs.year,bs.month),bs.grid().filterNotNull().size)
        }
        assertEquals("Nepali New Year",BsDate.parse("२०८३-०१-०१")!!.holidays().first())
        assertTrue(BsDate(2083,1,1).observances().contains("Mesh Sankranti"))
        assertNull(BsDate.parse("2083-04-32"))
    }
}
