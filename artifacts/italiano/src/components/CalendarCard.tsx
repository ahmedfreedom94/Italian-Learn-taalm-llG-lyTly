type CalendarCardProps = {
  word: string;
  categoryId: string;
};

const MONTHS_CONFIG: Record<string, { num: string; abbr: string; color: string }> = {
  GENNAIO:   { num: "01", abbr: "GEN", color: "#2196F3" },
  FEBBRAIO:  { num: "02", abbr: "FEB", color: "#00BCD4" },
  MARZO:     { num: "03", abbr: "MAR", color: "#4CAF50" },
  APRILE:    { num: "04", abbr: "APR", color: "#8BC34A" },
  MAGGIO:    { num: "05", abbr: "MAG", color: "#CDDC39" },
  GIUGNO:    { num: "06", abbr: "GIU", color: "#FFC107" },
  LUGLIO:    { num: "07", abbr: "LUG", color: "#FF9800" },
  AGOSTO:    { num: "08", abbr: "AGO", color: "#F44336" },
  SETTEMBRE: { num: "09", abbr: "SET", color: "#E91E63" },
  OTTOBRE:   { num: "10", abbr: "OTT", color: "#FF5722" },
  NOVEMBRE:  { num: "11", abbr: "NOV", color: "#607D8B" },
  DICEMBRE:  { num: "12", abbr: "DIC", color: "#3F51B5" },
};

const DAYS_CONFIG: Record<string, { abbr: string; color: string }> = {
  LUNEDI:    { abbr: "LUN", color: "#9C27B0" },
  MARTEDI:   { abbr: "MAR", color: "#7B1FA2" },
  MERCOLEDI: { abbr: "MER", color: "#2196F3" },
  GIOVEDI:   { abbr: "GIO", color: "#4CAF50" },
  VENERDI:   { abbr: "VEN", color: "#FFC107" },
  SABATO:    { abbr: "SAB", color: "#FF9800" },
  DOMENICA:  { abbr: "DOM", color: "#F44336" },
};

export function isCalendarWord(word: string, categoryId: string): boolean {
  if (categoryId === "mesi-stagioni") return word in MONTHS_CONFIG;
  if (categoryId === "giorni-settimana") return word in DAYS_CONFIG;
  return false;
}

export default function CalendarCard({ word, categoryId }: CalendarCardProps) {
  const isMonth = categoryId === "mesi-stagioni";
  const config = isMonth ? MONTHS_CONFIG[word] : DAYS_CONFIG[word];

  if (!config) return null;

  const color = config.color;
  const abbr = config.abbr;
  const num = isMonth ? (config as { num: string; abbr: string; color: string }).num : null;

  const isLightColor = ["#CDDC39", "#FFC107"].includes(color);

  return (
    <div className="relative flex items-center justify-center" style={{ width: "72px", height: "84px" }}>
      <div
        className="absolute bottom-0 left-0 right-0 rounded-xl"
        style={{
          top: "8px",
          background: "#c8c8c8",
          borderRadius: "10px",
          filter: "blur(2px)",
          opacity: 0.4,
          transform: "translateY(3px) translateX(2px)",
        }}
      />

      <div
        className="relative w-full overflow-hidden"
        style={{
          marginTop: "8px",
          height: "76px",
          borderRadius: "10px",
          background: "white",
          boxShadow: "0 2px 8px rgba(0,0,0,0.18)",
          border: "1px solid #e0e0e0",
        }}
      >
        <div
          className="flex flex-col items-center justify-center"
          style={{
            background: color,
            height: isMonth ? "38%" : "48%",
            padding: "2px 4px",
          }}
        >
          {isMonth && (
            <span
              style={{
                color: isLightColor ? "#555" : "white",
                fontWeight: 800,
                fontSize: "11px",
                lineHeight: 1,
              }}
            >
              {num}
            </span>
          )}
          {!isMonth && (
            <span
              style={{
                color: isLightColor ? "#555" : "white",
                fontWeight: 900,
                fontSize: "15px",
                lineHeight: 1,
                letterSpacing: "0.5px",
              }}
            >
              {abbr}
            </span>
          )}
        </div>

        {isMonth && (
          <div className="flex items-center justify-center" style={{ height: "62%" }}>
            <span
              style={{
                color: "#555",
                fontWeight: 900,
                fontSize: "18px",
                letterSpacing: "1px",
              }}
            >
              {abbr}
            </span>
          </div>
        )}

        {!isMonth && (
          <div className="flex flex-col items-center justify-center gap-1 py-1" style={{ height: "52%" }}>
            {[0, 1, 2].map((row) => (
              <div key={row} className="flex gap-1">
                {[0, 1, 2, 3, 4].map((col) => (
                  <div
                    key={col}
                    style={{
                      width: "5px",
                      height: "5px",
                      borderRadius: "1px",
                      background: (row === 0 && col < 2) || (row === 1 && col === 2) || (row === 2 && col === 4)
                        ? color
                        : "#e0e0e0",
                      opacity: 0.9,
                    }}
                  />
                ))}
              </div>
            ))}
          </div>
        )}
      </div>

      <div
        className="absolute"
        style={{
          top: "2px",
          left: "22%",
          width: "12px",
          height: "12px",
          borderRadius: "50%",
          background: "#888",
          border: "2px solid white",
          zIndex: 10,
          boxShadow: "0 1px 3px rgba(0,0,0,0.3)",
        }}
      />
      <div
        className="absolute"
        style={{
          top: "2px",
          right: "22%",
          width: "12px",
          height: "12px",
          borderRadius: "50%",
          background: "#888",
          border: "2px solid white",
          zIndex: 10,
          boxShadow: "0 1px 3px rgba(0,0,0,0.3)",
        }}
      />
    </div>
  );
}
