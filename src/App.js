import CalendarGrid from "./components/CalendarGrid";
import CalendarHero from "./components/CalendarHero";
import SavedNotes from "./components/SavedNotes";
import SidePanel from "./components/SidePanel";
import { useCalendarApp } from "./hooks/useCalendarApp";

export default function App() {
  const {
    activeNoteKey,
    animKey,
    cells,
    changeMonth,
    colors,
    clearSelection,
    flipping,
    getDateState,
    getHoliday,
    handleDayClick,
    HOLIDAYS,
    img,
    isDark,
    isToday,
    month,
    monthNotes,
    MONTHS,
    noteInput,
    notes,
    saveNote,
    selecting,
    selectedRange,
    setHoverDate,
    setMonthNotes,
    setNoteInput,
    setTheme,
    startDate,
    styles,
    year,
  } = useCalendarApp();

  return (
    <div style={styles.page}>
      <style>{`
        @keyframes flipPage {
          0% { transform: rotateX(0deg); opacity: 1; }
          50% { transform: rotateX(8deg); opacity: 0.4; }
          100% { transform: rotateX(0deg); opacity: 1; }
        }
        @media (min-width: 1360px) {
          .app-wrapper { max-width: 1240px !important; }
          .main-grid { grid-template-columns: minmax(0, 1fr) 360px !important; }
          .saved-section { max-width: 1240px !important; }
        }
        @media (max-width: 1024px) {
          .main-grid { grid-template-columns: minmax(0, 1fr) 320px !important; }
        }
        @media (max-width: 820px) {
          .main-grid { grid-template-columns: 1fr !important; }
          .cal-section {
            border-right: none !important;
            border-bottom: 1px solid !important;
            padding: 14px !important;
          }
          .side-panel { padding: 14px !important; }
          .hero-section { height: 172px !important; }
          .hero-bar { padding: 10px 12px !important; gap: 8px !important; }
          .icon-btn, .theme-btn { width: 38px !important; height: 38px !important; }
          .month-title { font-size: 30px !important; }
        }
        @media (max-width: 560px) {
          .app-wrapper { padding: 12px 10px 24px !important; }
          .saved-section { padding: 0 10px !important; margin: 16px auto 36px !important; }
          .hero-section { height: 150px !important; margin-bottom: 12px !important; }
          .hero-caption { display: none !important; }
          .hero-bar { padding: 8px 10px !important; }
          .month-title { font-size: 24px !important; }
          .year-label { font-size: 13px !important; }
          .day-cell, .day-cell-empty { min-height: 42px !important; }
          .day-cell { font-size: 13px !important; border-radius: 8px !important; }
          .day-holiday { display: none !important; }
          .saved-row { flex-direction: column !important; gap: 6px !important; }
        }
        @media (max-width: 380px) {
          .day-cell, .day-cell-empty { min-height: 36px !important; }
          .icon-btn, .theme-btn { width: 34px !important; height: 34px !important; }
          .month-title { font-size: 21px !important; }
        }
        @media (max-width: 700px) {
          .main-grid { grid-template-columns: 1fr !important; }
          .cal-section { border-right: none !important; border-bottom: 1px solid; }
          .hero-section { height: 160px !important; }
          .month-title { font-size: 28px !important; }
        }
      `}</style>

      <div style={styles.wrapper} className="app-wrapper">
        <CalendarHero
          animKey={animKey}
          img={img}
          isDark={isDark}
          monthName={MONTHS[month]}
          styles={styles}
          year={year}
          onChangeMonth={changeMonth}
          onToggleTheme={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
        />

        <div style={styles.mainGrid} className="main-grid">
          <CalendarGrid
            animKey={animKey}
            cells={cells}
            colors={colors}
            flipping={flipping}
            getDateState={getDateState}
            getHoliday={getHoliday}
            handleDayClick={handleDayClick}
            isToday={isToday}
            month={month}
            notes={notes}
            selecting={selecting}
            setHoverDate={setHoverDate}
            startDate={startDate}
            styles={styles}
            year={year}
          />

          <SidePanel
            HOLIDAYS={HOLIDAYS}
            MONTHS={MONTHS}
            activeNoteKey={activeNoteKey}
            month={month}
            monthNotes={monthNotes}
            noteInput={noteInput}
            saveNote={saveNote}
            selectedRange={selectedRange}
            selecting={selecting}
            startDate={startDate}
            styles={styles}
            onClearSelection={clearSelection}
            onMonthNotesChange={setMonthNotes}
            onNoteInputChange={setNoteInput}
          />
        </div>
      </div>

      <SavedNotes notes={notes} styles={styles} />
    </div>
  );
}
