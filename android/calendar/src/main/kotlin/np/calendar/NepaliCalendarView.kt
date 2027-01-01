package np.calendar

import android.app.Dialog
import android.content.Context
import android.view.*
import android.widget.*
import android.graphics.Color

enum class Selection { SINGLE, MULTIPLE, RANGE }

class NepaliCalendarView(context: Context) : LinearLayout(context) {
    var anchor = BsDate.today()
        private set
    var selected: List<BsDate> = emptyList()
        private set
    var mode = Selection.SINGLE
    var nepali = false
    var gregorian = false
    var switchable = false
    private fun jumpAd(date: java.time.LocalDate) =
        render(BsDate.fromAd(date.coerceIn(minimum.ad,maximum.ad)))
    var weekly = false
    var showEnglishDate = true
    var showHolidays = false
    var events: Map<BsDate,List<String>> = emptyMap()
    var minimum = BsDate.min
    var maximum = BsDate.max
    var disabled: (BsDate) -> Boolean = { false }
    var onChange: (List<BsDate>) -> Unit = {}
    var dayBuilder: ((BsDate,Boolean,List<String>) -> View)? = null
    var accent = Color.rgb(0,111,91)
    private val swipe = GestureDetector(context,object: GestureDetector.SimpleOnGestureListener(){
        override fun onDown(e: MotionEvent) = true
        override fun onFling(e1: MotionEvent?,e2: MotionEvent,x: Float,y: Float): Boolean {
            if (kotlin.math.abs(x) <= maxOf(300f,kotlin.math.abs(y))) return false
            move(if(x < 0) 1 else -1)
            return true
        }
    })
    override fun dispatchTouchEvent(e: MotionEvent): Boolean {
        if (swipe.onTouchEvent(e) && e.actionMasked == MotionEvent.ACTION_UP) {
            val cancel = MotionEvent.obtain(e)
            cancel.action = MotionEvent.ACTION_CANCEL
            super.dispatchTouchEvent(cancel)
            cancel.recycle()
            return true
        }
        return super.dispatchTouchEvent(e)
    }
    init { orientation = VERTICAL; render() }
    private fun enabled(d: BsDate) = d in minimum..maximum && !disabled(d)
    fun select(d: BsDate) {
        if (!enabled(d)) return
        selected = when(mode) {
            Selection.SINGLE -> listOf(d)
            Selection.RANGE -> if(selected.size == 1) (selected+d).sorted() else listOf(d)
            Selection.MULTIPLE -> if(d in selected) selected-d else (selected+d).sorted()
        }
        render(d)
        onChange(selected)
    }
    fun reset() { selected = emptyList(); render(); onChange(selected) }
    private fun move(n: Int) {
        if (gregorian && !weekly) return jumpAd(anchor.ad.plusMonths(n.toLong()))
        val target = if(weekly) BsDate.fromOrdinal((anchor.ordinal+7*n).coerceIn(0,BsDate.max.ordinal))
                     else runCatching { anchor.addMonths(n) }.getOrNull() ?: return
        render(target)
    }
    private fun row(vararg views: View) {
        val line = LinearLayout(context)
        views.forEach { line.addView(it, LayoutParams(0,LayoutParams.WRAP_CONTENT,1f)) }
        addView(line)
    }
    private fun button(label: String, action: ()->Unit) = Button(context).apply {
        text = label; isAllCaps = false; setPadding(0,0,0,0); setOnClickListener { action() }
    }
    private fun choices(labels: List<String>, index: Int, changed:(Int)->Unit) = Spinner(context).apply {
        adapter = ArrayAdapter(context,android.R.layout.simple_spinner_dropdown_item,labels)
        setSelection(index,false)
        onItemSelectedListener = object : AdapterView.OnItemSelectedListener {
            override fun onNothingSelected(p: AdapterView<*>?) {}
            override fun onItemSelected(p: AdapterView<*>?,v: View?,pos: Int,id: Long) {
                if(pos != index && isAttachedToWindow) changed(pos)
            }
        }
    }
    /** Call after changing configuration, or to jump to a BS date. */
    fun render(date: BsDate = anchor) {
        anchor = date.coerceIn(minimum,maximum)
        val a = anchor
        removeAllViews()
        if(switchable) row(button("BS"){gregorian=false;render()},button("AD"){gregorian=true;render()})
        if(gregorian) {
            val months = (if(nepali) "जनवरी फेब्रुअरी मार्च अप्रिल मे जुन जुलाई अगस्ट सेप्टेम्बर अक्टोबर नोभेम्बर डिसेम्बर" else "January February March April May June July August September October November December").split(" ")
            row(choices((minimum.ad.year..maximum.ad.year).map { digits(it.toString(),nepali) },a.ad.year-minimum.ad.year){
                jumpAd(a.ad.withYear(minimum.ad.year+it))
            },choices(months,a.ad.monthValue-1){jumpAd(a.ad.withMonth(it+1))})
        } else row(choices((minimum.year..maximum.year).map { digits(it.toString(),nepali) },a.year-minimum.year) {
            render(BsDate(minimum.year+it,a.month,1))
        },choices(BsDate.months(nepali),a.month-1){render(BsDate(a.year,it+1,1))})
        row(button("‹"){move(-1)},button(if(nepali) "आज" else "Today"){render(BsDate.today())},button("›"){move(1)})
        row(*(if(nepali) Table.weekNe else Table.weekEn).split(' ').map {
            TextView(context).apply { text=it; gravity=Gravity.CENTER }
        }.toTypedArray())
        fun titles(d: BsDate) = events[d].orEmpty() + if(showHolidays) d.holidays(nepali) else emptyList()
        val today = BsDate.today()
        for (week in (if(gregorian && !weekly) a.gregorianGrid() else a.grid(weekly)).chunked(7)) row(*week.map { d ->
            if(d == null) Space(context) else {
                val labels = titles(d)
                val active = d in selected
                val label = digits((if(gregorian) d.ad.dayOfMonth else d.day).toString(),nepali) + (if(labels.isEmpty()) "" else " •") + (if(showEnglishDate) "\n${if(gregorian) d.day else d.ad.dayOfMonth}" else "")
                val cell = dayBuilder?.invoke(d,active,labels) ?: button(label){}.apply {
                    if(active) { setBackgroundColor(accent); setTextColor(Color.WHITE) }
                    else if(mode==Selection.RANGE && selected.size==2 && d in selected.first()..selected.last()) setBackgroundColor((accent and 0xffffff) or 0x33000000)
                    if(d==today) paint.isUnderlineText = true
                }
                cell.contentDescription = (listOf(if(gregorian) d.ad.toString() else d.format(nepali))+labels).joinToString()
                cell.isSelected=active
                cell.setOnClickListener { select(d) }
                cell.isEnabled=enabled(d)
                cell
            }
        }.toTypedArray())
        selected.flatMap { titles(it) }.forEach { addView(TextView(context).apply { text=it }) }
        addView(EditText(context).apply {
            hint="YYYY-MM-DD";setSingleLine()
            setOnEditorActionListener { _,_,_ ->
                val d=if(gregorian) runCatching { BsDate.fromAd(java.time.LocalDate.parse(text.toString().map { it.digitToIntOrNull()?.digitToChar() ?: it }.joinToString(""))) }.getOrNull() else BsDate.parse(text.toString())
                if(d==null || !enabled(d)) error=if(nepali) "अमान्य मिति" else "Invalid date" else select(d)
                true
            }
        })
    }
    companion object {
        fun showPicker(context: Context, bottom: Boolean = false, configure: NepaliCalendarView.()->Unit = {}, picked:(BsDate)->Unit): Dialog {
            val dialog = Dialog(context)
            val calendar = NepaliCalendarView(context).apply {
                configure();render()
                val changed = onChange
                onChange = { days ->
                    changed(days)
                    if (days.isNotEmpty() && (mode == Selection.SINGLE || mode == Selection.RANGE && days.size == 2)) {
                        dialog.dismiss()
                        picked(days.last())
                    }
                }
            }
            val content = LinearLayout(context).apply {
                orientation = VERTICAL
                addView(calendar)
                if (calendar.mode == Selection.MULTIPLE) addView(Button(context).apply {
                    text = if (calendar.nepali) "ठीक छ" else "Done"
                    setOnClickListener { dialog.dismiss(); calendar.selected.lastOrNull()?.let(picked) }
                })
            }
            dialog.setContentView(ScrollView(context).apply { addView(content) })
            dialog.show()
            if(bottom) dialog.window?.setGravity(Gravity.BOTTOM)
            dialog.window?.setLayout(LayoutParams.MATCH_PARENT,LayoutParams.WRAP_CONTENT)
            return dialog
        }
    }
}

fun EnglishDatePicker(context: Context, configure: NepaliCalendarView.()->Unit = {}) =
    NepaliCalendarView(context).apply { gregorian=true; configure(); render() }
fun NeplaiDatePicker(context: Context, configure: NepaliCalendarView.()->Unit = {}) =
    NepaliCalendarView(context).apply { configure(); render() }
