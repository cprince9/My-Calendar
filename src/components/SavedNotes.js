export default function SavedNotes({ notes, styles }) {
  const entries = Object.entries(notes)
    .filter(([, text]) => text && String(text).trim())
    .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }));

  if (entries.length === 0) return null;

  return (
    <section style={styles.savedSection} className="saved-section">
      <div style={styles.savedCard}>
        <div style={styles.sideHeading}>Saved day notes</div>
        <div style={styles.savedList}>
          {entries.map(([key, text]) => (
            <div key={key} style={styles.savedRow} className="saved-row">
              <span style={styles.savedDate}>{key.replace(/-/g, " · ")}</span>
              <span style={styles.savedText}>{text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
