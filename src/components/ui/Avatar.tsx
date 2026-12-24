import React from 'react';
import { StyleProp, StyleSheet, Text, View, ViewStyle } from 'react-native';
import { useTheme } from '../../theme/ThemeContext';
import { Member } from '../../types';

export function Avatar({
  initials,
  color = '#BEF226',
  size = 40,
  ring = false,
  ringColor,
  badge,
  style,
}: {
  initials: string;
  color?: string;
  size?: number;
  ring?: boolean;
  ringColor?: string;
  badge?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}) {
  const { colors } = useTheme();
  const isLime = color.toUpperCase() === '#BEF226';

  return (
    <View style={[{ width: size, height: size }, style]}>
      <View
        style={[
          styles.circle,
          {
            width: size,
            height: size,
            borderRadius: size,
            backgroundColor: isLime ? colors.lime : color + '2E',
            borderWidth: ring ? 2 : 1.5,
            borderColor: ringColor || (ring ? colors.lime : color + '66'),
          },
        ]}>
        <Text
          style={{
            color: isLime ? colors.onLime : color,
            fontSize: Math.max(10, Math.round(size * 0.34)),
            fontWeight: '800',
            letterSpacing: 0.3,
          }}>
          {initials}
        </Text>
      </View>
      {badge ? <View style={styles.badgeWrap}>{badge}</View> : null}
    </View>
  );
}

export function AvatarStack({
  members,
  max = 3,
  size = 28,
}: {
  members: Member[];
  max?: number;
  size?: number;
}) {
  const { colors } = useTheme();
  const shown = members.slice(0, max);
  const extra = Math.max(0, members.length - max);

  return (
    <View style={styles.stackRow}>
      {shown.map((m, idx) => (
        <View
          key={m.id}
          style={[
            styles.stackItem,
            {
              marginLeft: idx === 0 ? 0 : -Math.round(size * 0.3),
              borderColor: colors.canvas,
              borderRadius: size,
            },
          ]}>
          <Avatar initials={m.initials} color={m.color} size={size} />
        </View>
      ))}
      {extra > 0 && (
        <View
          style={[
            styles.extraPill,
            {
              width: size,
              height: size,
              borderRadius: size,
              marginLeft: -Math.round(size * 0.3),
              backgroundColor: colors.surfaceCardHighest,
              borderColor: colors.canvas,
            },
          ]}>
          <Text style={{ color: colors.textPrimary, fontSize: 10, fontWeight: '800' }}>+{extra}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  circle: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeWrap: {
    position: 'absolute',
    right: -2,
    bottom: -2,
  },
  stackRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  stackItem: {
    borderWidth: 2,
  },
  extraPill: {
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
