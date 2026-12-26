import { StyleSheet } from 'react-native';
import { MD3LightTheme, configureFonts } from 'react-native-paper';

// Design direction: follows Idit's own site (yemima-conscious-path), so the
// app and the site read as one brand. Warm cream paper, deep navy ink, a muted
// watercolour blue for accents; Frank Ruhl Libre for headings, Assistant for
// everything else. Every screen reads from `colors` and `fonts` below, so the
// scheme stays a one-file change.

export const colors = {
  background: '#FFFBF2',   // page; matches the branches artwork's own background
  surface: '#FFFEFA',      // cards, sheets
  text: '#172C45',         // ink
  textSecondary: '#465A70',
  primary: '#3C6185',      // watercolour blue
  primaryDark: '#24425F',
  primarySoft: '#E6EFF7',  // selected states, quiet fills
  accent: '#7098B2',
  outline: '#D3E0EA',      // hairlines and borders
  locked: '#8A9AAA',
  error: '#B3362C',
};

// Loaded in app/_layout.tsx with useFonts; the keys are the family names.
export const fonts = {
  heading: 'FrankRuhlLibre_500Medium',
  headingBold: 'FrankRuhlLibre_700Bold',
  sans: 'Assistant_400Regular',
  sansMedium: 'Assistant_600SemiBold',
};

const heading = (fontSize: number, lineHeight: number, fontFamily = fonts.heading) =>
  ({ fontFamily, fontSize, lineHeight, fontWeight: '400' as const, letterSpacing: 0 });
const sans = (fontSize: number, lineHeight: number, fontFamily = fonts.sans) =>
  ({ fontFamily, fontSize, lineHeight, fontWeight: '400' as const, letterSpacing: 0 });

export const theme = {
  ...MD3LightTheme,
  roundness: 3,
  fonts: configureFonts({
    config: {
      displayLarge: heading(48, 56, fonts.headingBold),
      displayMedium: heading(40, 48, fonts.headingBold),
      displaySmall: heading(34, 42, fonts.headingBold),
      headlineLarge: heading(30, 38, fonts.headingBold),
      headlineMedium: heading(26, 34),
      headlineSmall: heading(23, 30),
      titleLarge: heading(21, 28),
      titleMedium: heading(18, 25),
      titleSmall: sans(14, 20, fonts.sansMedium),
      labelLarge: sans(15, 20, fonts.sansMedium),
      labelMedium: sans(13, 18, fonts.sansMedium),
      labelSmall: sans(12, 16, fonts.sansMedium),
      bodyLarge: sans(17, 26),
      bodyMedium: sans(15, 23),
      bodySmall: sans(13, 19),
      default: sans(15, 23),
    },
  }),
  colors: {
    ...MD3LightTheme.colors,
    primary: colors.primary,
    onPrimary: '#FFFFFF',
    primaryContainer: colors.primarySoft,
    onPrimaryContainer: colors.primaryDark,
    secondary: colors.accent,
    secondaryContainer: colors.primarySoft,
    onSecondaryContainer: colors.primaryDark,
    surface: colors.surface,
    surfaceVariant: colors.background,
    background: colors.background,
    onSurface: colors.text,
    onSurfaceVariant: colors.textSecondary,
    onBackground: colors.text,
    outline: colors.outline,
    outlineVariant: colors.outline,
    error: colors.error,
    // MD3 tints every raised surface with the primary colour; flatten them all
    // to paper so nothing reads as a purple-washed Android bar.
    elevation: {
      level0: 'transparent',
      level1: colors.surface,
      level2: colors.surface,
      level3: colors.surface,
      level4: colors.surface,
      level5: colors.surface,
    },
  },
};

// Top bars: transparent over the paper with a hairline underneath, not a
// raised tinted bar.
export const appbarStyle = {
  backgroundColor: 'transparent',
  borderBottomWidth: StyleSheet.hairlineWidth,
  borderBottomColor: colors.outline,
};

// Shown in the catalogue header and on the lock screen.
export const APP_NAME = 'שיעורים בחשיבה הכרתית – ימימה';
export const TEACHER_NAME = 'עידית שילה';

// Lessons are bought outside the app: Idit collects via Bit/Paybox on WhatsApp
// and opens access from her own admin screens.
export const WHATSAPP_URL = 'https://wa.me/972527710084';
export const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.idityemimalessons.app';
