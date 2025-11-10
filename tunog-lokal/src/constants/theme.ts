export const COLORS = {
  primary: '#111827',
  accent: '#F59E0B',
  text: '#111827',
  textSecondary: '#6B7280',
  white: '#FFFFFF',
  border: '#E5E7EB',
  background: '#FFFFFF',
};

export const SIZES = {
  base: 8,
  radius: 12,
  padding: 16,
  h1: 28,
  h2: 22,
  h3: 18,
  body: 14,
};

export const FONTS = {
  h1: { fontSize: SIZES.h1, fontWeight: '700' as const },
  h2: { fontSize: SIZES.h2, fontWeight: '700' as const },
  h3: { fontSize: SIZES.h3, fontWeight: '600' as const },
  body: { fontSize: SIZES.body, fontWeight: '400' as const },
};
