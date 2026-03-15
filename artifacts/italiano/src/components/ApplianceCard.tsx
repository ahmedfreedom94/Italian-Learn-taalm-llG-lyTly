type Props = { word: string };

const APPLIANCE_WORDS = [
  "LAVATRICE", "FRIGORIFERO", "FERRO DA STIRO", "VENTILATORE",
  "SCOPA", "LAMPADINA", "PRESA ELETTRICA", "TERMOMETRO",
  "RADIO", "STAMPANTE", "BATTERIA", "MAGNETE",
];

export function isApplianceWord(word: string): boolean {
  return APPLIANCE_WORDS.includes(word);
}

/* ── WASHING MACHINE ── */
function LavatriceIcon() {
  return (
    <svg viewBox="0 0 100 100" width="100%" height="100%">
      <rect x="10" y="8" width="80" height="84" rx="8" fill="#F5F5F5" stroke="#BDBDBD" strokeWidth="2"/>
      <rect x="10" y="8" width="80" height="20" rx="6" fill="#1565C0"/>
      <circle cx="25" cy="18" r="4" fill="#42A5F5"/>
      <circle cx="38" cy="18" r="4" fill="#29B6F6"/>
      <rect x="68" y="13" width="14" height="10" rx="3" fill="#0D47A1"/>
      <circle cx="50" cy="58" r="26" fill="#1E88E5" stroke="#0D47A1" strokeWidth="2.5"/>
      <circle cx="50" cy="58" r="20" fill="#E3F2FD" stroke="#90CAF9" strokeWidth="1.5"/>
      <circle cx="50" cy="58" r="14" fill="white" stroke="#BBDEFB" strokeWidth="1"/>
      <ellipse cx="44" cy="52" rx="7" ry="10" fill="#29B6F6" opacity="0.5" transform="rotate(-30,44,52)"/>
      <ellipse cx="56" cy="64" rx="7" ry="10" fill="#42A5F5" opacity="0.4" transform="rotate(-30,56,64)"/>
      <circle cx="50" cy="58" r="4" fill="#1565C0"/>
    </svg>
  );
}

/* ── REFRIGERATOR ── */
function FrigoriferoIcon() {
  return (
    <svg viewBox="0 0 100 100" width="100%" height="100%">
      <rect x="18" y="5" width="64" height="90" rx="8" fill="#E3F2FD" stroke="#90CAF9" strokeWidth="2"/>
      <rect x="18" y="5" width="64" height="36" rx="8" fill="#BBDEFB" stroke="#90CAF9" strokeWidth="2"/>
      <rect x="18" y="39" width="64" height="2" fill="#90CAF9"/>
      <rect x="72" y="15" width="5" height="18" rx="2.5" fill="#64B5F6"/>
      <rect x="72" y="49" width="5" height="28" rx="2.5" fill="#64B5F6"/>
      <text x="50" y="30" textAnchor="middle" fontSize="16" fill="#1565C0">❄️</text>
      <rect x="28" y="50" width="18" height="4" rx="2" fill="#90CAF9"/>
      <rect x="28" y="60" width="22" height="4" rx="2" fill="#90CAF9"/>
      <rect x="28" y="70" width="15" height="4" rx="2" fill="#90CAF9"/>
    </svg>
  );
}

/* ── CLOTHES IRON ── */
function FerroIcon() {
  return (
    <svg viewBox="0 0 100 100" width="100%" height="100%">
      <path d="M12,70 L12,52 Q12,44 20,44 L70,44 Q88,44 88,60 L88,70 Z" fill="#78909C" stroke="#546E7A" strokeWidth="2"/>
      <path d="M12,52 Q12,36 30,36 L68,36 Q60,44 20,44 Q12,44 12,52 Z" fill="#90A4AE"/>
      <rect x="38" y="28" width="18" height="16" rx="4" fill="#546E7A"/>
      <rect x="42" y="24" width="10" height="6" rx="3" fill="#37474F"/>
      <ellipse cx="30" cy="70" rx="5" ry="3" fill="#546E7A"/>
      <ellipse cx="50" cy="70" rx="5" ry="3" fill="#546E7A"/>
      <ellipse cx="70" cy="70" rx="5" ry="3" fill="#546E7A"/>
      {[[30,18],[38,12],[46,8],[54,12],[62,18]].map(([x,y],i) => (
        <g key={i}>
          <line x1={x} y1={y+6} x2={x} y2={y} stroke="#90CAF9" strokeWidth="2" strokeLinecap="round"/>
          <line x1={x-3} y1={y+3} x2={x-6} y2={y-2} stroke="#90CAF9" strokeWidth="1.5" strokeLinecap="round"/>
          <line x1={x+3} y1={y+3} x2={x+6} y2={y-2} stroke="#90CAF9" strokeWidth="1.5" strokeLinecap="round"/>
        </g>
      ))}
      <circle cx="62" cy="55" r="4" fill="#FF5722"/>
      <circle cx="73" cy="55" r="3" fill="#FF8A65"/>
    </svg>
  );
}

/* ── ELECTRIC FAN ── */
function VentilatoreIcon() {
  return (
    <svg viewBox="0 0 100 100" width="100%" height="100%">
      <rect x="44" y="72" width="12" height="18" rx="3" fill="#607D8B"/>
      <rect x="32" y="86" width="36" height="8" rx="4" fill="#546E7A"/>
      <circle cx="50" cy="44" r="28" fill="#ECEFF1" stroke="#B0BEC5" strokeWidth="2"/>
      <circle cx="50" cy="44" r="22" fill="#CFD8DC" stroke="#B0BEC5" strokeWidth="1.5"/>
      {[0, 72, 144, 216, 288].map((angle, i) => {
        const rad = (angle * Math.PI) / 180;
        const cx = 50 + Math.cos(rad) * 13;
        const cy = 44 + Math.sin(rad) * 13;
        return (
          <ellipse
            key={i}
            cx={cx} cy={cy}
            rx="9" ry="5"
            fill="#42A5F5"
            stroke="#1976D2"
            strokeWidth="1"
            transform={`rotate(${angle + 45},${cx},${cy})`}
          />
        );
      })}
      <circle cx="50" cy="44" r="8" fill="#1565C0" stroke="#0D47A1" strokeWidth="1.5"/>
      <circle cx="50" cy="44" r="3" fill="white"/>
    </svg>
  );
}

/* ── BROOM ── */
function ScopaIcon() {
  return (
    <svg viewBox="0 0 100 100" width="100%" height="100%">
      <line x1="65" y1="8" x2="35" y2="80" stroke="#8D6E63" strokeWidth="6" strokeLinecap="round"/>
      <ellipse cx="30" cy="86" rx="22" ry="10" fill="#FFA000" transform="rotate(-10,30,86)"/>
      {[-12,-6,0,6,12].map((dx,i) => (
        <line key={i} x1={30+dx} y1={80} x2={28+dx*1.2} y2={96} stroke="#FF6F00" strokeWidth="2" strokeLinecap="round"/>
      ))}
    </svg>
  );
}

/* ── LIGHT BULB ── */
function LampadinaIcon() {
  return (
    <svg viewBox="0 0 100 100" width="100%" height="100%">
      <circle cx="50" cy="38" r="28" fill="#FFF9C4" stroke="#F9A825" strokeWidth="2"/>
      <path d="M38,60 Q38,72 44,76 L56,76 Q62,72 62,60 Z" fill="#F9A825"/>
      <rect x="40" y="76" width="20" height="5" rx="2" fill="#BDBDBD"/>
      <rect x="41" y="81" width="18" height="5" rx="2" fill="#9E9E9E"/>
      <rect x="42" y="86" width="16" height="5" rx="2" fill="#757575"/>
      {[[50,5],[75,16],[85,40],[20,16],[15,40]].map(([x,y],i) => (
        <line key={i} x1={50+(x-50)*0.7} y1={38+(y-38)*0.7} x2={x} y2={y} stroke="#FFD54F" strokeWidth="2.5" strokeLinecap="round"/>
      ))}
      <circle cx="50" cy="38" r="10" fill="#FFD54F" opacity="0.8"/>
    </svg>
  );
}

/* ── POWER PLUG ── */
function SprinaIcon() {
  return (
    <svg viewBox="0 0 100 100" width="100%" height="100%">
      <rect x="30" y="28" width="40" height="44" rx="20" fill="#616161" stroke="#424242" strokeWidth="2"/>
      <rect x="43" y="8" width="6" height="22" rx="3" fill="#757575"/>
      <rect x="51" y="8" width="6" height="22" rx="3" fill="#757575"/>
      <circle cx="44" cy="46" r="5" fill="#212121"/>
      <circle cx="56" cy="46" r="5" fill="#212121"/>
      <rect x="45" y="70" width="10" height="20" rx="5" fill="#757575"/>
      <line x1="50" y1="90" x2="40" y2="96" stroke="#616161" strokeWidth="4" strokeLinecap="round"/>
      <line x1="50" y1="90" x2="60" y2="96" stroke="#616161" strokeWidth="4" strokeLinecap="round"/>
    </svg>
  );
}

/* ── THERMOMETER ── */
function TermometroIcon() {
  return (
    <svg viewBox="0 0 100 100" width="100%" height="100%">
      <rect x="44" y="10" width="12" height="60" rx="6" fill="#ECEFF1" stroke="#B0BEC5" strokeWidth="2"/>
      <circle cx="50" cy="78" r="14" fill="#F44336" stroke="#C62828" strokeWidth="2"/>
      <rect x="47" y="36" width="6" height="40" rx="3" fill="#F44336"/>
      {[20,30,40,50].map((y,i) => (
        <line key={i} x1={56} y1={y} x2={63} y2={y} stroke="#90A4AE" strokeWidth="2" strokeLinecap="round"/>
      ))}
    </svg>
  );
}

/* ── RADIO ── */
function RadioIcon() {
  return (
    <svg viewBox="0 0 100 100" width="100%" height="100%">
      <rect x="8" y="32" width="84" height="56" rx="8" fill="#FF8F00" stroke="#E65100" strokeWidth="2"/>
      <line x1="50" y1="8" x2="30" y2="32" stroke="#FF8F00" strokeWidth="4" strokeLinecap="round"/>
      <circle cx="32" cy="60" r="16" fill="#FFF9C4" stroke="#F9A825" strokeWidth="2"/>
      <circle cx="32" cy="60" r="10" fill="#FFD54F"/>
      <circle cx="32" cy="60" r="4" fill="#FF8F00"/>
      <rect x="56" y="44" width="28" height="6" rx="3" fill="#FFF8E1"/>
      <rect x="56" y="56" width="22" height="6" rx="3" fill="#FFF8E1"/>
      <rect x="56" y="68" width="26" height="6" rx="3" fill="#FFF8E1"/>
      <circle cx="82" cy="80" r="5" fill="#4CAF50" stroke="#2E7D32" strokeWidth="1"/>
    </svg>
  );
}

/* ── PRINTER ── */
function StampanteIcon() {
  return (
    <svg viewBox="0 0 100 100" width="100%" height="100%">
      <rect x="16" y="40" width="68" height="36" rx="6" fill="#546E7A" stroke="#37474F" strokeWidth="2"/>
      <rect x="28" y="18" width="44" height="26" rx="4" fill="#ECEFF1" stroke="#B0BEC5" strokeWidth="2"/>
      <rect x="28" y="64" width="44" height="26" rx="2" fill="#ECEFF1" stroke="#B0BEC5" strokeWidth="2"/>
      <rect x="36" y="70" width="28" height="4" rx="2" fill="#B0BEC5"/>
      <rect x="36" y="78" width="20" height="4" rx="2" fill="#B0BEC5"/>
      <rect x="36" y="86" width="24" height="4" rx="2" fill="#B0BEC5"/>
      <circle cx="72" cy="54" r="5" fill="#4CAF50"/>
      <rect x="26" y="48" width="30" height="8" rx="4" fill="#37474F"/>
    </svg>
  );
}

/* ── BATTERY ── */
function BatteriaIcon() {
  return (
    <svg viewBox="0 0 100 100" width="100%" height="100%">
      <rect x="18" y="22" width="64" height="56" rx="8" fill="#E8F5E9" stroke="#388E3C" strokeWidth="2.5"/>
      <rect x="40" y="12" width="20" height="12" rx="4" fill="#4CAF50"/>
      <rect x="22" y="26" width="18" height="48" rx="4" fill="#4CAF50"/>
      <rect x="44" y="26" width="18" height="48" rx="4" fill="#4CAF50" opacity="0.7"/>
      <rect x="66" y="26" width="12" height="48" rx="4" fill="#4CAF50" opacity="0.35"/>
      <text x="50" y="60" textAnchor="middle" fontSize="22" fontWeight="bold" fill="#2E7D32">+</text>
    </svg>
  );
}

/* ── MAGNET ── */
function MagneteIcon() {
  return (
    <svg viewBox="0 0 100 100" width="100%" height="100%">
      <path d="M20,20 L20,60 Q20,82 50,82 Q80,82 80,60 L80,20 L62,20 L62,60 Q62,64 50,64 Q38,64 38,60 L38,20 Z"
        fill="none" stroke="#F44336" strokeWidth="12" strokeLinecap="round"/>
      <line x1="20" y1="20" x2="38" y2="20" stroke="#F44336" strokeWidth="12" strokeLinecap="round"/>
      <line x1="62" y1="20" x2="80" y2="20" stroke="#1565C0" strokeWidth="12" strokeLinecap="round"/>
      <circle cx="20" cy="20" r="6" fill="#E53935"/>
      <circle cx="80" cy="20" r="6" fill="#1565C0"/>
      <text x="29" y="18" fontSize="11" fill="white" fontWeight="bold">N</text>
      <text x="69" y="18" fontSize="11" fill="white" fontWeight="bold">S</text>
    </svg>
  );
}

const ICON_MAP: Record<string, JSX.Element> = {
  LAVATRICE: <LavatriceIcon />,
  FRIGORIFERO: <FrigoriferoIcon />,
  "FERRO DA STIRO": <FerroIcon />,
  VENTILATORE: <VentilatoreIcon />,
  SCOPA: <ScopaIcon />,
  LAMPADINA: <LampadinaIcon />,
  "PRESA ELETTRICA": <SprinaIcon />,
  TERMOMETRO: <TermometroIcon />,
  RADIO: <RadioIcon />,
  STAMPANTE: <StampanteIcon />,
  BATTERIA: <BatteriaIcon />,
  MAGNETE: <MagneteIcon />,
};

export default function ApplianceCard({ word }: Props) {
  const icon = ICON_MAP[word];
  if (!icon) return null;
  return (
    <div style={{ width: "100%", padding: "4px" }}>
      {icon}
    </div>
  );
}
