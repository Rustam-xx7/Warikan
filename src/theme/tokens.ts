export type ThemeMode = 'dark' | 'light';

export interface ThemeColors {
  mode: ThemeMode;
  canvas: string;
  canvasElevated: string;
  surface: string;
  surfaceCard: string;
  surfaceCardHigh: string;
  surfaceCardHighest: string;
  surfaceInput: string;
  surfaceHero: string;
  surfaceHeroAlt: string;
  lime: string;
  limeBright: string;
  limeGlow: string;
  limeSoftBg: string;
  limeBorder: string;
  onLime: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  textOnHero: string;
  textOnHeroSecondary: string;
  coral: string;
  coralBg: string;
  coralBorder: string;
  mint: string;
  mintBg: string;
  amber: string;
  amberBg: string;
  border: string;
  borderStrong: string;
  borderTopHighlight: string;
  borderActive: string;
  dockBg: string;
  dockBorder: string;
  overlay: string;
  dangerBg: string;
  dangerBorder: string;
  qrBg: string;
  qrFg: string;
  white: string;
  black: string;
}

export const darkColors: ThemeColors = {
  mode: 'dark',
  canvas: '#0C100D',
  canvasElevated: '#111712',
  surface: '#101411',
  surfaceCard: '#171F18',
  surfaceCardHigh: '#1D261E',
  surfaceCardHighest: '#243126',
  surfaceInput: '#0B0F0C',
  surfaceHero: '#161E17',
  surfaceHeroAlt: '#1F2A1A',
  lime: '#BEF226',
  limeBright: '#D5F95D',
  limeGlow: 'rgba(190, 242, 38, 0.28)',
  limeSoftBg: 'rgba(190, 242, 38, 0.14)',
  limeBorder: 'rgba(190, 242, 38, 0.35)',
  onLime: '#111700',
  textPrimary: '#FFFFFF',
  textSecondary: '#9CB09B',
  textMuted: '#607361',
  textOnHero: '#FFFFFF',
  textOnHeroSecondary: '#9CB09B',
  coral: '#FF7A6C',
  coralBg: 'rgba(255, 122, 108, 0.14)',
  coralBorder: 'rgba(255, 122, 108, 0.28)',
  mint: '#34D399',
  mintBg: 'rgba(52, 211, 153, 0.14)',
  amber: '#F59E0B',
  amberBg: 'rgba(245, 158, 11, 0.14)',
  border: 'rgba(255, 255, 255, 0.08)',
  borderStrong: 'rgba(255, 255, 255, 0.14)',
  borderTopHighlight: 'rgba(255, 255, 255, 0.15)',
  borderActive: 'rgba(190, 242, 38, 0.42)',
  dockBg: '#171F18',
  dockBorder: 'rgba(255, 255, 255, 0.10)',
  overlay: 'rgba(0, 0, 0, 0.78)',
  dangerBg: 'rgba(255, 122, 108, 0.10)',
  dangerBorder: 'rgba(255, 122, 108, 0.25)',
  qrBg: '#F8FAF5',
  qrFg: '#0E120F',
  white: '#FFFFFF',
  black: '#000000',
};

export const lightColors: ThemeColors = {
  mode: 'light',
  canvas: '#F4F8F1',
  canvasElevated: '#EFF4EB',
  surface: '#F7FBF4',
  surfaceCard: '#FFFFFF',
  surfaceCardHigh: '#F1F5EE',
  surfaceCardHighest: '#E5E9E3',
  surfaceInput: '#F5F8F2',
  surfaceHero: '#181E19',
  surfaceHeroAlt: '#26301F',
  lime: '#BEF226',
  limeBright: '#D4F65D',
  limeGlow: 'rgba(190, 242, 38, 0.35)',
  limeSoftBg: '#ECFBD4',
  limeBorder: 'rgba(78, 103, 0, 0.25)',
  onLime: '#131614',
  textPrimary: '#181D19',
  textSecondary: '#545F53',
  textMuted: '#7E887B',
  textOnHero: '#FFFFFF',
  textOnHeroSecondary: '#B3C2B2',
  coral: '#DF4848',
  coralBg: '#FFEEEE',
  coralBorder: 'rgba(223, 72, 72, 0.22)',
  mint: '#16A34A',
  mintBg: '#DCFCE7',
  amber: '#D97706',
  amberBg: '#FEF3C7',
  border: 'rgba(24, 29, 25, 0.08)',
  borderStrong: 'rgba(24, 29, 25, 0.14)',
  borderTopHighlight: 'rgba(255, 255, 255, 0.92)',
  borderActive: 'rgba(78, 103, 0, 0.45)',
  dockBg: '#FFFFFF',
  dockBorder: 'rgba(24, 29, 25, 0.08)',
  overlay: 'rgba(19, 22, 20, 0.62)',
  dangerBg: '#FFF1F2',
  dangerBorder: 'rgba(223, 72, 72, 0.25)',
  qrBg: '#FFFFFF',
  qrFg: '#131614',
  white: '#FFFFFF',
  black: '#000000',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  margin: 20,
  xl: 24,
  xxl: 32,
} as const;

export const radius = {
  sm: 8,
  md: 14,
  lg: 18,
  xl: 24,
  xxl: 28,
  full: 9999,
} as const;

export const typography = {
  hero: { fontSize: 38, lineHeight: 44, fontWeight: '800' as const, letterSpacing: -1.1 },
  h1: { fontSize: 28, lineHeight: 34, fontWeight: '800' as const, letterSpacing: -0.6 },
  h2: { fontSize: 22, lineHeight: 28, fontWeight: '700' as const, letterSpacing: -0.4 },
  h3: { fontSize: 18, lineHeight: 24, fontWeight: '700' as const, letterSpacing: -0.2 },
  subtitle: { fontSize: 16, lineHeight: 22, fontWeight: '600' as const },
  currencyLg: { fontSize: 34, lineHeight: 40, fontWeight: '800' as const, letterSpacing: -1.0 },
  currencyMd: { fontSize: 22, lineHeight: 28, fontWeight: '700' as const, letterSpacing: -0.5 },
  bodyLg: { fontSize: 15, lineHeight: 22, fontWeight: '500' as const },
  body: { fontSize: 14, lineHeight: 20, fontWeight: '400' as const },
  labelLg: { fontSize: 14, lineHeight: 18, fontWeight: '700' as const, letterSpacing: 0.15 },
  labelMd: { fontSize: 12, lineHeight: 16, fontWeight: '600' as const, letterSpacing: 0.2 },
  labelSm: { fontSize: 10, lineHeight: 14, fontWeight: '700' as const, letterSpacing: 0.5 },
} as const;

export const elevation = (mode: ThemeMode) => ({
  card:
    mode === 'dark'
      ? {
          shadowColor: '#000000',
          shadowOffset: { width: 0, height: 5 },
          shadowOpacity: 0.3,
          shadowRadius: 10,
          elevation: 3,
        }
      : {
          shadowColor: '#131614',
          shadowOffset: { width: 0, height: 6 },
          shadowOpacity: 0.06,
          shadowRadius: 12,
          elevation: 3,
        },
  hero: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: mode === 'dark' ? 0.4 : 0.18,
    shadowRadius: 16,
    elevation: 6,
  },
  limeGlow: {
    shadowColor: '#BEF226',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: mode === 'dark' ? 0.25 : 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  dock: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: mode === 'dark' ? 0.32 : 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
});
