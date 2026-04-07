import { formatDate } from "../utils/dateUtils";

export default function SidePanel({
  HOLIDAYS,
  MONTHS,
  activeNoteKey,
  month,
  monthNotes,
  noteInput,
  saveNote,
  selectedRange,
  selecting,
  startDate,
  styles,
  onClearSelection,
  onMonthNotesChange,
  onNoteInputChange,
}) {
  const monthHolidays = Object.entries(HOLIDAYS)
    .filter(([key]) => key.startsWith(`${month + 1}-`))
    .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }));

  return (
    <aside style={styles.sidePanel} className="side-panel">
      <div>
        <div style={styles.sideHeading}>Selection</div>
        {selectedRange ? (
          <div style={styles.rangeSummary}>
            <div>
              {formatDate(selectedRange.lo, MONTHS)} → {formatDate(selectedRange.hi, MONTHS)}
            </div>
            <div style={styles.textMuted}>{selectedRange.days} days</div>
            <button type="button" style={styles.smallBtn} onClick={onClearSelection}>
              Clear selection
            </button>
          </div>
        ) : selecting && startDate ? (
          <p style={styles.textMuted}>Choose a second date to complete the range, or click another day.</p>
        ) : (
          <p style={styles.textMuted}>Click a day to start a range or add a note.</p>
        )}
      </div>

      <div>
        <div style={styles.sideHeading}>Day note</div>
        {activeNoteKey ? (
          <>
            <div style={{ ...styles.textMuted, marginBottom: 6 }}>{activeNoteKey.replace(/-/g, " · ")}</div>
            <textarea
              style={styles.textArea}
              value={noteInput}
              onChange={(e) => onNoteInputChange(e.target.value)}
              placeholder="Write a note for this day…"
            />
            <button type="button" style={styles.primaryBtn} onClick={saveNote}>
              Save note
            </button>
          </>
        ) : (
          <p style={styles.textMuted}>Select a day on the calendar to attach a note.</p>
        )}
      </div>

      <div>
        <div style={styles.sideHeading}>Month scratchpad</div>
        <textarea
          style={styles.textArea}
          value={monthNotes}
          onChange={(e) => onMonthNotesChange(e.target.value)}
          placeholder="Plans, reminders, anything for this month…"
        />
      </div>

      <div>
        <div style={styles.sideHeading}>Holidays this month</div>
        {monthHolidays.length === 0 ? (
          <p style={styles.textMuted}>No listed holidays for this month.</p>
        ) : (
          <ul style={styles.holidayList}>
            {monthHolidays.map(([key, label]) => (
              <li key={key} style={styles.holidayItem}>
                <strong>{key.split("-")[1]}</strong> — {label}
              </li>
            ))}
          </ul>
        )}
      </div>
    </aside>
  );
}
