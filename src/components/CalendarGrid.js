import { DAYS } from "../constants/calendarData";

export default function CalendarGrid({
  animKey,
  cells,
  colors,
  flipping,
  getDateState,
  getHoliday,
  handleDayClick,
  isToday,
  month,
  notes,
  selecting,
  setHoverDate,
  startDate,
  styles,
  year,
}) {
  const noteKey = (d) => `${year}-${month + 1}-${d}`;

  const cellStyleFor = (d, state) => {
    const base = { ...styles.dayCell };
    if (state === "start" || state === "end") {
      return {
        ...base,
        background: colors.startEnd,
        color: "#fff",
        borderColor: colors.startEnd,
        fontWeight: 700,
      };
    }
    if (state === "between") {
      return {
        ...base,
        background: colors.between,
        borderColor: `${colors.accent}44`,
      };
    }
    if (isToday(d)) {
      return {
        ...base,
        background: colors.todayBg,
        borderColor: colors.accent,
      };
    }
    return base;
  };

  return (
    <div style={styles.calSection} className="cal-section">
      <div
        style={{
          ...styles.calInner,
          animation: flipping ? "flipPage 0.7s ease" : undefined,
        }}
        key={animKey}
      >
        <div style={styles.weekdayRow}>
          {DAYS.map((day) => (
            <div key={day} style={styles.weekdayCell}>
              {day}
            </div>
          ))}
        </div>
        <div style={styles.daysGrid}>
          {cells.map((d, i) => {
            if (d == null) {
              return <div key={`empty-${year}-${month}-${i}`} style={styles.dayCellEmpty} className="day-cell-empty" />;
            }
            const state = getDateState(d);
            const holiday = getHoliday(d);
            const hasNote = Boolean(notes[noteKey(d)]);
            return (
              <button
                type="button"
                key={noteKey(d)}
                style={cellStyleFor(d, state)}
                className="day-cell"
                onClick={() => handleDayClick(d)}
                onMouseEnter={() => selecting && startDate && setHoverDate({ y: year, m: month, d })}
                onMouseLeave={() => selecting && setHoverDate(null)}
              >
                <span>{d}</span>
                {holiday ? <span style={styles.dayCellHoliday} className="day-holiday">{holiday}</span> : null}
                {hasNote ? <span style={styles.noteDot} title="Has note" /> : null}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
