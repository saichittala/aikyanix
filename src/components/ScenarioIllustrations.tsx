export type ScenarioIllustrationKind =
  | 'delivery'
  | 'strategy'
  | 'forecasting'
  | 'governance'
  | 'sap'
  | 'databricks'
  | 'azure'
  | 'agent';

export function ScenarioIllustration({ kind }: { kind: ScenarioIllustrationKind }) {
  switch (kind) {
    case 'delivery':
      return (
        <svg viewBox="0 0 320 200" fill="none" role="img" aria-label="Finance reporting platform delivery illustration">
          <defs>
            <linearGradient id="illDelBg" x1="0" y1="0" x2="320" y2="200" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#122B30" />
              <stop offset="100%" stopColor="#081418" />
            </linearGradient>
          </defs>
          <rect width="320" height="200" rx="14" fill="url(#illDelBg)" />
          <rect x="24" y="34" width="68" height="36" rx="8" fill="#1A3B42" stroke="#2DD4BF" strokeOpacity="0.45" />
          <rect x="24" y="82" width="68" height="36" rx="8" fill="#1A3B42" stroke="#2DD4BF" strokeOpacity="0.45" />
          <rect x="24" y="130" width="68" height="36" rx="8" fill="#1A3B42" stroke="#2DD4BF" strokeOpacity="0.45" />
          <path d="M92 52 H126 V100 H148 M92 100 H148 M92 148 H126 V100" stroke="#F4B95A" strokeWidth="2" strokeLinecap="round" />
          <rect x="148" y="64" width="148" height="72" rx="12" fill="#221910" stroke="#F4B95A" strokeOpacity="0.6" />
          <rect x="164" y="82" width="44" height="8" rx="4" fill="#F4B95A" />
          <rect x="164" y="100" width="116" height="6" rx="3" fill="#FAF5EC" fillOpacity="0.3" />
          <rect x="164" y="114" width="84" height="6" rx="3" fill="#2DD4BF" fillOpacity="0.65" />
        </svg>
      );
    case 'strategy':
      return (
        <svg viewBox="0 0 320 200" fill="none" role="img" aria-label="Phased cloud platform strategy illustration">
          <defs>
            <linearGradient id="illStrBg" x1="0" y1="0" x2="320" y2="200" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#13333A" />
              <stop offset="100%" stopColor="#07181C" />
            </linearGradient>
          </defs>
          <rect width="320" height="200" rx="14" fill="url(#illStrBg)" />
          <path d="M36 146 L112 114 L196 86 L284 48" stroke="#F4B95A" strokeWidth="2.5" strokeDasharray="5 5" strokeLinecap="round" />
          <rect x="30" y="128" width="54" height="44" rx="8" fill="#1B424A" stroke="#2DD4BF" strokeOpacity="0.5" />
          <rect x="108" y="96" width="54" height="76" rx="8" fill="#1F4D56" stroke="#2DD4BF" strokeOpacity="0.65" />
          <rect x="186" y="68" width="54" height="104" rx="8" fill="#2B4034" stroke="#F4B95A" strokeOpacity="0.7" />
          <circle cx="284" cy="48" r="10" fill="#F4B95A" fillOpacity="0.25" stroke="#F4B95A" strokeWidth="2" />
          <circle cx="284" cy="48" r="4" fill="#FDE6B8" />
        </svg>
      );
    case 'forecasting':
      return (
        <svg viewBox="0 0 320 200" fill="none" role="img" aria-label="Demand forecasting AI model illustration">
          <defs>
            <linearGradient id="illFcBg" x1="0" y1="0" x2="320" y2="200" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#2B160B" />
              <stop offset="100%" stopColor="#120905" />
            </linearGradient>
            <linearGradient id="illFcArea" x1="160" y1="54" x2="160" y2="164" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F4B95A" stopOpacity="0.38" />
              <stop offset="100%" stopColor="#F4B95A" stopOpacity="0" />
            </linearGradient>
          </defs>
          <rect width="320" height="200" rx="14" fill="url(#illFcBg)" />
          <path d="M28 156 H292 M28 122 H292 M28 88 H292 M28 54 H292" stroke="#FAF5EC" strokeOpacity="0.08" />
          <path d="M36 142 L86 128 L136 134 L182 98 L234 74 L286 56 V164 H36 Z" fill="url(#illFcArea)" />
          <path d="M36 142 L86 128 L136 134 L182 98" stroke="#FAF5EC" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M182 98 L234 74 L286 56" stroke="#F4B95A" strokeWidth="2.6" strokeDasharray="5 4" strokeLinecap="round" />
          <path d="M36 148 L112 140 L182 128 L286 118" stroke="#2DD4BF" strokeOpacity="0.6" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="182" cy="98" r="5" fill="#FAF5EC" />
          <circle cx="286" cy="56" r="5" fill="#F4B95A" />
        </svg>
      );
    case 'governance':
      return (
        <svg viewBox="0 0 320 200" fill="none" role="img" aria-label="Data ownership and quality monitoring illustration">
          <defs>
            <linearGradient id="illGovBg" x1="0" y1="0" x2="320" y2="200" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#261B12" />
              <stop offset="100%" stopColor="#120C08" />
            </linearGradient>
          </defs>
          <rect width="320" height="200" rx="14" fill="url(#illGovBg)" />
          <circle cx="100" cy="100" r="58" stroke="#F4B95A" strokeOpacity="0.22" strokeDasharray="5 6" />
          <path d="M100 58 L136 72 V102 C136 124 120 140 100 146 C80 140 64 124 64 102 V72 L100 58 Z" fill="#3A281A" stroke="#F4B95A" strokeWidth="2" />
          <path d="M88 102 L96 110 L114 92" stroke="#2DD4BF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="174" y="56" width="116" height="24" rx="6" fill="#2E2218" stroke="#F4B95A" strokeOpacity="0.35" />
          <rect x="174" y="90" width="116" height="24" rx="6" fill="#2E2218" stroke="#2DD4BF" strokeOpacity="0.4" />
          <rect x="174" y="124" width="116" height="24" rx="6" fill="#2E2218" stroke="#F4B95A" strokeOpacity="0.35" />
          <circle cx="190" cy="68" r="4" fill="#2DD4BF" />
          <circle cx="190" cy="102" r="4" fill="#F4B95A" />
          <circle cx="190" cy="136" r="4" fill="#2DD4BF" />
        </svg>
      );
    case 'sap':
      return (
        <svg viewBox="0 0 320 200" fill="none" role="img" aria-label="SAP BW to Datasphere modernization illustration">
          <defs>
            <linearGradient id="illSapBg" x1="0" y1="0" x2="320" y2="200" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#162442" />
              <stop offset="100%" stopColor="#091020" />
            </linearGradient>
          </defs>
          <rect width="320" height="200" rx="14" fill="url(#illSapBg)" />
          <rect x="28" y="64" width="84" height="72" rx="10" fill="#1F335C" stroke="#60A5FA" strokeOpacity="0.55" />
          <rect x="42" y="84" width="56" height="8" rx="4" fill="#93C5FD" />
          <rect x="42" y="102" width="40" height="6" rx="3" fill="#FAF5EC" fillOpacity="0.35" />
          <path d="M118 100 H198 M188 92 L198 100 L188 108" stroke="#F4B95A" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="206" y="48" width="86" height="104" rx="12" fill="#143640" stroke="#2DD4BF" strokeOpacity="0.65" />
          <circle cx="249" cy="84" r="16" stroke="#2DD4BF" strokeWidth="2" />
          <rect x="224" y="114" width="50" height="8" rx="4" fill="#F4B95A" />
          <rect x="224" y="130" width="38" height="6" rx="3" fill="#FAF5EC" fillOpacity="0.4" />
        </svg>
      );
    case 'databricks':
      return (
        <svg viewBox="0 0 320 200" fill="none" role="img" aria-label="Databricks lakehouse and Genie illustration">
          <defs>
            <linearGradient id="illDbBg" x1="0" y1="0" x2="320" y2="200" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#3B1910" />
              <stop offset="100%" stopColor="#180A06" />
            </linearGradient>
          </defs>
          <rect width="320" height="200" rx="14" fill="url(#illDbBg)" />
          <path d="M56 76 L112 48 L168 76 L112 104 Z" fill="#7C311C" stroke="#FB923C" strokeWidth="1.8" />
          <path d="M56 104 L112 132 L168 104" stroke="#FDBA74" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M56 130 L112 158 L168 130" stroke="#F97316" strokeWidth="1.8" strokeLinecap="round" />
          <rect x="192" y="56" width="102" height="88" rx="12" fill="#2A1610" stroke="#F4B95A" strokeOpacity="0.55" />
          <circle cx="216" cy="82" r="8" fill="#F4B95A" fillOpacity="0.28" stroke="#F4B95A" strokeWidth="1.6" />
          <rect x="232" y="78" width="44" height="7" rx="3.5" fill="#FDE6B8" />
          <rect x="208" y="104" width="70" height="6" rx="3" fill="#FAF5EC" fillOpacity="0.32" />
          <rect x="208" y="120" width="52" height="6" rx="3" fill="#FB923C" fillOpacity="0.7" />
        </svg>
      );
    case 'azure':
      return (
        <svg viewBox="0 0 320 200" fill="none" role="img" aria-label="Azure cloud analytics modernization illustration">
          <defs>
            <linearGradient id="illAzBg" x1="0" y1="0" x2="320" y2="200" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0D2C4D" />
              <stop offset="100%" stopColor="#061426" />
            </linearGradient>
          </defs>
          <rect width="320" height="200" rx="14" fill="url(#illAzBg)" />
          <path d="M96 116 H204 C222 116 236 102 236 85 C236 69 224 56 208 54 C202 36 184 24 164 24 C139 24 119 44 118 68 C100 71 86 86 86 104 C86 111 90 116 96 116 Z" fill="#133F6E" stroke="#38BDF8" strokeWidth="2" />
          <path d="M124 116 V142 M160 116 V152 M196 116 V142" stroke="#38BDF8" strokeOpacity="0.7" strokeWidth="2" strokeLinecap="round" />
          <rect x="92" y="146" width="136" height="26" rx="8" fill="#173252" stroke="#F4B95A" strokeOpacity="0.55" />
          <circle cx="110" cy="159" r="4" fill="#2DD4BF" />
          <rect x="122" y="156" width="88" height="6" rx="3" fill="#FAF5EC" fillOpacity="0.45" />
        </svg>
      );
    case 'agent':
      return (
        <svg viewBox="0 0 320 200" fill="none" role="img" aria-label="Governed AI agent approval workflow illustration">
          <defs>
            <linearGradient id="illAgBg" x1="0" y1="0" x2="320" y2="200" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#26190F" />
              <stop offset="100%" stopColor="#0F1A1D" />
            </linearGradient>
          </defs>
          <rect width="320" height="200" rx="14" fill="url(#illAgBg)" />
          <rect x="24" y="64" width="72" height="72" rx="12" fill="#1A2C32" stroke="#2DD4BF" strokeOpacity="0.55" />
          <circle cx="60" cy="92" r="10" fill="#2DD4BF" fillOpacity="0.25" stroke="#2DD4BF" strokeWidth="1.8" />
          <rect x="40" y="114" width="40" height="6" rx="3" fill="#FAF5EC" fillOpacity="0.45" />
          <path d="M96 100 H126" stroke="#F4B95A" strokeWidth="2" strokeDasharray="4 4" />
          <rect x="126" y="54" width="76" height="92" rx="12" fill="#332315" stroke="#F4B95A" strokeWidth="1.8" />
          <path d="M164 74 L178 82 V96 C178 106 171 113 164 116 C157 113 150 106 150 96 V82 L164 74 Z" fill="#F4B95A" fillOpacity="0.2" stroke="#F4B95A" strokeWidth="1.6" />
          <rect x="142" y="126" width="44" height="6" rx="3" fill="#FDE6B8" />
          <path d="M202 100 H230" stroke="#2DD4BF" strokeWidth="2" />
          <rect x="230" y="64" width="66" height="72" rx="12" fill="#183328" stroke="#10B981" strokeOpacity="0.65" />
          <path d="M252 100 L260 108 L276 92" stroke="#34D399" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}
