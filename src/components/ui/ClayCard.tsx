import React from 'react';
import { StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import { useTheme } from '../../theme/ThemeContext';
import { radius, spacing } from '../../theme/tokens';

interface ClayCardProps {
  children: React.ReactNode;
  variant?: 'card' | 'high' | 'hero' | 'recessed';
  padding?: number;
  borderRadius?: number;
  active?: boolean;
  style?: StyleProp<ViewStyle>;
}

export function ClayCard({
  children,
  variant = 'card',
  padding = spacing.lg,
  borderRadius = radius.xl,
  active = false,
  style,
}: ClayCardProps) {
  const { colors, shadows } = useTheme();

  const backgroundColor =
    variant === 'hero'
      ? colors.surfaceHero
      : variant === 'high'
      ? colors.surfaceCardHigh
      : variant === 'recessed'
      ? colors.surfaceInput
      : colors.surfaceCard;

  const borderColor = active
    ? colors.borderActive
    : variant === 'hero'
    ? 'rgba(190, 242, 38, 0.22)'
    : colors.border;

  const borderTopColor = active
    ? colors.borderActive
    : variant === 'hero'
    ? 'rgba(255, 255, 255, 0.16)'
    : variant === 'recessed'
    ? 'rgba(0, 0, 0, 0.35)'
    : colors.borderTopHighlight;

  const borderBottomColor =
    variant === 'recessed'
      ? colors.border
      : colors.mode === 'dark'
      ? 'rgba(0, 0, 0, 0.48)'
      : 'rgba(24, 29, 25, 0.09)';

  const shadowStyle =
    variant === 'hero' ? shadows.hero : variant === 'recessed' ? undefined : shadows.card;

  return (
    <View
      style={[
        styles.base,
        shadowStyle,
        {
          backgroundColor,
          borderColor,
          borderTopColor,
          borderBottomColor,
          borderRadius,
          padding,
        },
        style,
      ]}>
      {variant === 'hero' && (
        <>
          <View
            pointerEvents="none"
            style={[
              styles.heroGlow,
              { backgroundColor: 'rgba(190, 242, 38, 0.15)', borderRadius: 120 },
            ]}
          />
          <View
            pointerEvents="none"
            style={[
              styles.heroGlowSecondary,
              { backgroundColor: 'rgba(52, 211, 153, 0.06)', borderRadius: 100 },
            ]}
          />
        </>
      )}
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    borderWidth: 1,
    overflow: 'hidden',
  },
  heroGlow: {
    position: 'absolute',
    width: 190,
    height: 190,
    top: -85,
    right: -60,
  },
  heroGlowSecondary: {
    position: 'absolute',
    width: 150,
    height: 150,
    bottom: -75,
    left: -50,
  },
});
