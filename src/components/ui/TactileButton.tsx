import React, { useEffect, useRef } from 'react';
import {
  Animated,
  Pressable,
  StyleProp,
  StyleSheet,
  Text,
  TextStyle,
  View,
  ViewStyle,
} from 'react-native';
import { useTheme } from '../../theme/ThemeContext';
import { radius, typography } from '../../theme/tokens';

interface TactileButtonProps {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'danger' | 'ghost';
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  pulse?: boolean;
  fullWidth?: boolean;
  size?: 'lg' | 'md' | 'sm';
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  disabled?: boolean;
}

export function TactileButton({
  label,
  onPress,
  variant = 'primary',
  leftIcon,
  rightIcon,
  pulse = false,
  fullWidth = true,
  size = 'lg',
  style,
  textStyle,
  disabled = false,
}: TactileButtonProps) {
  const { colors, shadows } = useTheme();
  const pressScale = useRef(new Animated.Value(1)).current;
  const breath = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!pulse || variant !== 'primary') {
      breath.setValue(0);
      return;
    }
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(breath, { toValue: 1, duration: 1500, useNativeDriver: true }),
        Animated.timing(breath, { toValue: 0, duration: 1500, useNativeDriver: true }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [breath, pulse, variant]);

  const handlePressIn = () => {
    Animated.spring(pressScale, {
      toValue: 0.96,
      useNativeDriver: true,
      speed: 45,
      bounciness: 6,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(pressScale, {
      toValue: 1,
      useNativeDriver: true,
      speed: 30,
      bounciness: 8,
    }).start();
  };

  const bg =
    variant === 'primary'
      ? colors.lime
      : variant === 'secondary'
      ? colors.surfaceCardHighest
      : variant === 'danger'
      ? colors.dangerBg
      : 'transparent';

  const borderColor =
    variant === 'outline'
      ? colors.borderStrong
      : variant === 'danger'
      ? colors.dangerBorder
      : variant === 'secondary'
      ? colors.border
      : 'transparent';

  const fg =
    variant === 'primary'
      ? colors.onLime
      : variant === 'danger'
      ? colors.coral
      : colors.textPrimary;

  const padV = size === 'lg' ? 15 : size === 'md' ? 12 : 8;
  const padH = size === 'lg' ? 22 : size === 'md' ? 18 : 14;

  const breathScale = breath.interpolate({ inputRange: [0, 1], outputRange: [1, 1.018] });

  return (
    <Animated.View
      style={[
        fullWidth && styles.fullWidth,
        {
          transform: [{ scale: Animated.multiply(pressScale, pulse ? breathScale : 1) }],
          opacity: disabled ? 0.5 : 1,
        },
      ]}>
      <Pressable
        disabled={disabled}
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={[
          styles.btn,
          variant === 'primary' ? shadows.limeGlow : undefined,
          {
            backgroundColor: bg,
            borderColor,
            borderTopColor:
              variant === 'secondary' ? colors.borderTopHighlight : borderColor,
            borderWidth: variant === 'outline' || variant === 'danger' || variant === 'secondary' ? 1 : 0,
            paddingVertical: padV,
            paddingHorizontal: padH,
          },
          style,
        ]}>
        {variant === 'primary' && (
          <View pointerEvents="none" style={styles.topSheen} />
        )}
        {leftIcon ? <View style={styles.iconGap}>{leftIcon}</View> : null}
        <Text
          numberOfLines={1}
          style={[
            typography.labelLg,
            { color: fg, fontSize: size === 'sm' ? 12 : 14 },
            textStyle,
          ]}>
          {label}
        </Text>
        {rightIcon ? <View style={styles.iconGapRight}>{rightIcon}</View> : null}
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  fullWidth: {
    width: '100%',
  },
  btn: {
    borderRadius: radius.full,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  topSheen: {
    position: 'absolute',
    top: 0,
    left: 16,
    right: 16,
    height: 1.5,
    backgroundColor: 'rgba(255,255,255,0.55)',
    borderRadius: 2,
  },
  iconGap: {
    marginRight: 8,
  },
  iconGapRight: {
    marginLeft: 8,
  },
});
