// Team bib colours from the design system. Colour means "the bib you play in today",
// so known teams always render in the system palette, whatever hex is stored.

export const BIB_COLORS = {
  green: '#0ae448',
  blue: '#00bae2',
  red: '#ff5a47',
  yellow: '#ffc933',
} as const;

/** Presets offered when creating/editing a team. */
export const BIB_PRESETS: { name: string; hex: string }[] = [
  { name: 'Зелені', hex: BIB_COLORS.green },
  { name: 'Сині', hex: BIB_COLORS.blue },
  { name: 'Червоні', hex: BIB_COLORS.red },
  { name: 'Жовті', hex: BIB_COLORS.yellow },
];

// Colours the app used before the redesign (stored in Firestore)
const LEGACY: Record<string, string> = {
  '#4caf50': BIB_COLORS.green,
  '#22c55e': BIB_COLORS.green,
  '#10b981': BIB_COLORS.green,
  '#2196f3': BIB_COLORS.blue,
  '#3b82f6': BIB_COLORS.blue,
  '#06b6d4': BIB_COLORS.blue,
  '#f44336': BIB_COLORS.red,
  '#ef4444': BIB_COLORS.red,
  '#f59e0b': BIB_COLORS.yellow,
  '#ffeb3b': BIB_COLORS.yellow,
};

const BY_NAME: [RegExp, string][] = [
  [/зелен/i, BIB_COLORS.green],
  [/син|блак/i, BIB_COLORS.blue],
  [/червон/i, BIB_COLORS.red],
  [/жовт/i, BIB_COLORS.yellow],
];

/** Display colour for a team: by name first, then legacy hex, otherwise as stored. */
export const bibColor = (name: string, stored: string): string => {
  const byName = BY_NAME.find(([re]) => re.test(name));
  if (byName) return byName[1];
  return LEGACY[stored?.toLowerCase()] ?? stored;
};
