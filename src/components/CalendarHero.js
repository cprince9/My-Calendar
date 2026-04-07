export default function CalendarHero({
  animKey,
  img,
  isDark,
  monthName,
  styles,
  year,
  onChangeMonth,
  onToggleTheme,
}) {
  return (
    <div style={styles.heroSection} className="hero-section">
      <div style={styles.heroImageWrap} key={animKey}>
        <img src={img.url} alt="" style={styles.heroImage} />
        <div style={styles.heroGradient} aria-hidden />
      </div>
      <div style={styles.heroCaption} className="hero-caption">{img.label}</div>
      <div style={styles.heroBar} className="hero-bar">
        <button type="button" style={styles.iconBtn} className="icon-btn" onClick={() => onChangeMonth(-1)} aria-label="Previous month">
          ‹
        </button>
        <div style={styles.heroTitleBlock}>
          <div className="month-title" style={styles.monthTitle}>
            {monthName}
          </div>
          <div style={styles.yearLabel} className="year-label">{year}</div>
        </div>
        <button type="button" style={styles.iconBtn} className="icon-btn" onClick={() => onChangeMonth(1)} aria-label="Next month">
          ›
        </button>
        <button
          type="button"
          style={styles.themeBtn}
          className="theme-btn"
          onClick={onToggleTheme}
          aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
          title={isDark ? "Light mode" : "Dark mode"}
        >
          {isDark ? "☀" : "☾"}
        </button>
      </div>
    </div>
  );
}
