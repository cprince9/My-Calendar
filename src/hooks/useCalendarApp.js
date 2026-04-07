import { useState, useCallback } from "react";
import { HOLIDAYS, MONTH_IMAGES, MONTH_PALETTES, MONTHS } from "../constants/calendarData";
import { buildCalendarCells, getDateState, toKey, isSameDay } from "../utils/dateUtils";
import { getCalendarStyles } from "../styles/calendarStyles";

export function useCalendarApp() {
  const today = new Date();
  const [year, setYear] = useState(today.getFullYear());
  const [month, setMonth] = useState(today.getMonth());
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [hoverDate, setHoverDate] = useState(null);
  const [selecting, setSelecting] = useState(false);
  const [notes, setNotes] = useState({});
  const [noteInput, setNoteInput] = useState("");
  const [activeNoteKey, setActiveNoteKey] = useState(null);
  const [monthNotes, setMonthNotes] = useState("");
  const [animKey, setAnimKey] = useState(0);
  const [flipping, setFlipping] = useState(false);
  const [theme, setTheme] = useState("dark");

  const palette = MONTH_PALETTES[month];
  const img = MONTH_IMAGES[month];

  const changeMonth = useCallback(
    (delta) => {
      setFlipping(true);
      setTimeout(() => {
        setMonth((prev) => {
          let m = prev + delta;
          let y = year;
          if (m < 0) {
            m = 11;
            y -= 1;
          }
          if (m > 11) {
            m = 0;
            y += 1;
          }
          setYear(y);
          setAnimKey((k) => k + 1);
          return m;
        });
        setFlipping(false);
      }, 350);
      setStartDate(null);
      setEndDate(null);
      setSelecting(false);
    },
    [year]
  );

  const handleDayClick = (d) => {
    const cell = { y: year, m: month, d };
    if (!selecting || !startDate) {
      setStartDate(cell);
      setEndDate(null);
      setSelecting(true);
    } else {
      if (isSameDay(cell, startDate)) {
        setStartDate(null);
        setSelecting(false);
        return;
      }
      const s = new Date(startDate.y, startDate.m, startDate.d);
      const c = new Date(cell.y, cell.m, cell.d);
      if (c < s) {
        setEndDate(startDate);
        setStartDate(cell);
      } else setEndDate(cell);
      setSelecting(false);
    }
    const key = toKey(year, month, d);
    setActiveNoteKey(key);
    setNoteInput(notes[key] || "");
  };

  const saveNote = () => {
    if (!activeNoteKey) return;
    setNotes((prev) => ({ ...prev, [activeNoteKey]: noteInput }));
  };

  const cells = buildCalendarCells(year, month);
  const isToday = (d) =>
    d && year === today.getFullYear() && month === today.getMonth() && d === today.getDate();
  const getHoliday = (d) => HOLIDAYS[`${month + 1}-${d}`];

  const isDark = theme === "dark";

  const colors = isDark
    ? {
        pageBg: palette.bg,
        cardBg: palette.soft,
        border: `${palette.accent}33`,
        text: palette.text,
        muted: `${palette.text}88`,
        accent: palette.accent,
        startEnd: palette.accent,
        between: `${palette.accent}33`,
        todayBg: `${palette.accent}44`,
        header: palette.text,
      }
    : {
        pageBg: "#f4f1ea",
        cardBg: "#fffdf7",
        border: "#d4c9b0",
        text: "#2c2416",
        muted: "#8a7a60",
        accent: "#c45e20",
        startEnd: "#c45e20",
        between: "#f5dfc8",
        todayBg: "#fdeedd",
        header: "#4a3820",
      };

  const styles = getCalendarStyles({ colors, isDark, palette, isToday, flipping });

  const selectedRange =
    startDate && endDate
      ? (() => {
          const s = new Date(startDate.y, startDate.m, startDate.d);
          const e = new Date(endDate.y, endDate.m, endDate.d);
          const [lo, hi] = s <= e ? [startDate, endDate] : [endDate, startDate];
          const diff = Math.round(Math.abs(e - s) / 86400000) + 1;
          return { lo, hi, days: diff };
        })()
      : null;

  const clearSelection = () => {
    setStartDate(null);
    setEndDate(null);
    setSelecting(false);
    setActiveNoteKey(null);
  };

  return {
    activeNoteKey,
    animKey,
    cells,
    changeMonth,
    colors,
    endDate,
    flipping,
    getDateState: (d) => getDateState(d, { year, month, startDate, endDate, selecting, hoverDate }),
    getHoliday,
    handleDayClick,
    img,
    isDark,
    isToday,
    month,
    monthNotes,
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
    clearSelection,
    MONTHS,
    HOLIDAYS,
  };
}
