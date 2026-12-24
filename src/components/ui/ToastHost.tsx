import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../../state/AppContext';
import { useTheme } from '../../theme/ThemeContext';
import { radius, typography } from '../../theme/tokens';
import { CheckIcon } from '../icons/Icons';

export function ToastHost() {
  const { toast } = useApp();
  const { colors, shadows } = useTheme();
  const insets = useSafeAreaInsets();
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(20)).current;

  useEffect(() => {
    if (toast) {
      opacity.setValue(0);
      translateY.setValue(18);
      Animated.parallel([
        Animated.timing(opacity, { toValue: 1, duration: 220, useNativeDriver: true }),
        Animated.spring(translateY, { toValue: 0, speed: 24, bounciness: 6, useNativeDriver: true }),
      ]).start();
    } else {
      Animated.timing(opacity, { toValue: 0, duration: 180, useNativeDriver: true }).start();
    }
  }, [opacity, toast, translateY]);

  if (!toast) return null;

  const accent =
    toast.tone === 'coral' ? colors.coral : toast.tone === 'info' ? colors.mint : colors.lime;

  return (
    <Animated.View
      pointerEvents="none"
      style={[
        styles.wrap,
        {
          bottom: Math.max(insets.bottom, 16) + 90,
          opacity,
          transform: [{ translateY }],
        },
      ]}>
      <View
        style={[
          styles.pill,
          shadows.dock,
          {
            backgroundColor: colors.mode === 'dark' ? colors.surfaceCardHighest : colors.surfaceHero,
            borderColor: accent + '66',
          },
        ]}>
        <View style={[styles.dot, { backgroundColor: accent }]}>
          <CheckIcon size={10} color="#111700" />
        </View>
        <Text numberOfLines={2} style={[typography.labelMd, { color: '#FFFFFF', flexShrink: 1 }]}>
          {toast.message}
        </Text>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    position: 'absolute',
    left: 20,
    right: 20,
    alignItems: 'center',
    zIndex: 200,
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 11,
    borderRadius: radius.full,
    borderWidth: 1,
    gap: 10,
    maxWidth: '96%',
  },
  dot: {
    width: 18,
    height: 18,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
