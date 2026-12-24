import React from 'react';
import { StyleProp, StyleSheet, Text, View, ViewStyle } from 'react-native';
import { useTheme } from '../../theme/ThemeContext';
import { radius, typography } from '../../theme/tokens';

export function Badge({
  label,
  tone = 'neutral',
  leftDot = false,
  solid = false,
  style,
}: {
  label: string;
  tone?: 'lime' | 'coral' | 'mint' | 'amber' | 'neutral';
  leftDot?: boolean;
  solid?: boolean;
  style?: StyleProp<ViewStyle>;
}) {
  const { colors } = useTheme();

  const palette = {
    lime: { bg: solid ? colors.lime : colors.limeSoftBg, fg: solid ? colors.onLime : colors.mode === 'dark' ? colors.lime : '#3F5500', dot: solid ? colors.onLime : colors.lime, border: colors.limeBorder },
    coral: { bg: solid ? colors.coral : colors.coralBg, fg: solid ? '#FFFFFF' : colors.coral, dot: colors.coral, border: colors.coralBorder },
    mint: { bg: solid ? colors.mint : colors.mintBg, fg: solid ? '#072216' : colors.mint, dot: colors.mint, border: 'rgba(52,211,153,0.3)' },
    amber: { bg: solid ? colors.amber : colors.amberBg, fg: solid ? '#FFFFFF' : colors.amber, dot: colors.amber, border: 'rgba(245,158,11,0.3)' },
    neutral: { bg: colors.surfaceCardHighest, fg: colors.textSecondary, dot: colors.textMuted, border: colors.border },
  }[tone];

  return (
    <View
      style={[
        styles.pill,
        { backgroundColor: palette.bg, borderColor: palette.border },
        style,
      ]}>
      {leftDot ? <View style={[styles.dot, { backgroundColor: palette.dot }]} /> : null}
      <Text numberOfLines={1} style={[typography.labelSm, { color: palette.fg }]}>
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radius.full,
    borderWidth: 1,
    alignSelf: 'flex-start',
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 6,
    marginRight: 5,
  },
});
