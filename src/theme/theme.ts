/**
 * SoberMate — Design tokens
 *
 * Univers visuel : blanc, moderne, premium, solaire — accents orange.
 * Ces tokens sont la "source de vérité" du design system.
 * Ils sont volontairement structurés (couleurs / espacements / rayons /
 * typographie) pour pouvoir être transposés tels quels dans Figma.
 */

export const colors = {
  // Fonds
  background: '#FFFFFF',
  surface: '#F7F7F8', // cartes, zones secondaires
  surfaceAlt: '#F1F1F3',
  border: '#E6E6EA',

  // Texte
  textPrimary: '#1A1A1F',
  textSecondary: '#6B7280',
  textMuted: '#9CA3AF',
  textOnPrimary: '#FFFFFF',

  // Accent principal (orange solaire)
  primary: '#FF7A00',
  primaryDark: '#E96A00',
  primaryLight: '#FF9A3D',
  primarySoft: '#FFF1E5', // fond orange très léger

  // États (jauges de conso, feedback)
  success: '#22C55E', // dans l'objectif
  warning: '#F59E0B', // proche de l'objectif
  danger: '#EF4444', // au-dessus de l'objectif

  // Dégradé solaire (splash, en-têtes)
  gradientStart: '#FF8A1E',
  gradientEnd: '#FF6A00',
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
} as const;

export const radius = {
  sm: 8,
  md: 14,
  lg: 20,
  xl: 28,
  pill: 999,
} as const;

/**
 * Typographie.
 * fontFamily non défini = police système : SF Pro sur iOS, Roboto sur Android.
 * (Inter pourra être ajoutée plus tard via @expo-google-fonts/inter.)
 */
export const typography = {
  display: { fontSize: 34, fontWeight: '800', lineHeight: 40 },
  title: { fontSize: 26, fontWeight: '700', lineHeight: 32 },
  heading: { fontSize: 20, fontWeight: '700', lineHeight: 26 },
  body: { fontSize: 16, fontWeight: '400', lineHeight: 24 },
  bodyStrong: { fontSize: 16, fontWeight: '600', lineHeight: 24 },
  caption: { fontSize: 13, fontWeight: '500', lineHeight: 18 },
} as const;

export const shadow = {
  card: {
    shadowColor: '#000000',
    shadowOpacity: 0.06,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
    elevation: 3,
  },
} as const;

export const theme = { colors, spacing, radius, typography, shadow } as const;

export type Theme = typeof theme;
