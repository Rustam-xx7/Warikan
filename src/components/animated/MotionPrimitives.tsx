import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Easing,
  StyleProp,
  StyleSheet,
  Text,
  TextStyle,
  View,
  ViewStyle,
} from 'react-native';

/**
 * Staggered fade + slide-up entrance matching Stitch `fadeSlideUp` / `cascadeFadeUp`.
 */
export function FadeSlideUp({
  children,
  delay = 0,
  duration = 460,
  distance = 16,
  style,
}: {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  distance?: number;
  style?: StyleProp<ViewStyle>;
}) {
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(distance)).current;
  const scale = useRef(new Animated.Value(0.985)).current;

  useEffect(() => {
    const anim = Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration,
        delay,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(translateY, {
        toValue: 0,
        duration,
        delay,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(scale, {
        toValue: 1,
        duration,
        delay,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]);
    anim.start();
    return () => anim.stop();
  }, [delay, distance, duration, opacity, scale, translateY]);

  return (
    <Animated.View style={[style, { opacity, transform: [{ translateY }, { scale }] }]}>
      {children}
    </Animated.View>
  );
}

/**
 * Smooth vertical ambient float matching Stitch `ambientFloat` (splash pills, empty states).
 */
export function AmbientFloat({
  children,
  amplitude = 6,
  duration = 2800,
  delay = 0,
  style,
}: {
  children: React.ReactNode;
  amplitude?: number;
  duration?: number;
  delay?: number;
  style?: StyleProp<ViewStyle>;
}) {
  const y = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.delay(delay),
        Animated.timing(y, {
          toValue: -amplitude,
          duration: duration / 2,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(y, {
          toValue: 0,
          duration: duration / 2,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [amplitude, delay, duration, y]);

  return <Animated.View style={[style, { transform: [{ translateY: y }] }]}>{children}</Animated.View>;
}

/**
 * Breathing scale/opacity glow matching Stitch `limeBreathe` / `neonBreathe` / `ringPulse`.
 */
export function PulseDot({
  size = 8,
  color = '#BEF226',
  style,
}: {
  size?: number;
  color?: string;
  style?: StyleProp<ViewStyle>;
}) {
  const ringScale = useRef(new Animated.Value(1)).current;
  const ringOpacity = useRef(new Animated.Value(0.8)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.parallel([
        Animated.timing(ringScale, {
          toValue: 2.3,
          duration: 1600,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(ringOpacity, {
          toValue: 0,
          duration: 1600,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true,
        }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [ringOpacity, ringScale]);

  return (
    <View style={[{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }, style]}>
      <Animated.View
        style={{
          position: 'absolute',
          width: size,
          height: size,
          borderRadius: size,
          backgroundColor: color,
          opacity: ringOpacity,
          transform: [{ scale: ringScale }],
        }}
      />
      <View style={{ width: size, height: size, borderRadius: size, backgroundColor: color }} />
    </View>
  );
}

/**
 * Expanding radar ring behind avatars/icons (Confirm Payment, Splash emblem).
 */
export function RadarRing({
  size = 92,
  color = '#BEF226',
  children,
}: {
  size?: number;
  color?: string;
  children: React.ReactNode;
}) {
  const scale = useRef(new Animated.Value(0.92)).current;
  const opacity = useRef(new Animated.Value(0.55)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.parallel([
        Animated.timing(scale, {
          toValue: 1.48,
          duration: 2100,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0,
          duration: 2100,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [opacity, scale]);

  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <Animated.View
        style={{
          position: 'absolute',
          width: size,
          height: size,
          borderRadius: size,
          borderWidth: 2,
          borderColor: color,
          opacity,
          transform: [{ scale }],
        }}
      />
      {children}
    </View>
  );
}

/**
 * Animated currency counter rollup for hero balance numbers.
 */
export function CountUpCurrency({
  value,
  prefix = '₹',
  duration = 750,
  style,
}: {
  value: number;
  prefix?: string;
  duration?: number;
  style?: StyleProp<TextStyle>;
}) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    let start: number | null = null;
    let rafId = 0;
    const step = (ts: number) => {
      if (start === null) start = ts;
      const p = Math.min(1, (ts - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(Math.round(value * eased));
      if (p < 1) {
        rafId = requestAnimationFrame(step);
      }
    };
    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [duration, value]);

  return (
    <Text style={style}>
      {prefix}
      {Math.round(Math.abs(display)).toLocaleString('en-IN')}
    </Text>
  );
}

/**
 * Traveling glowing dot for Settle Up flow topology arrows.
 */
export function FlowParticle({ color = '#BEF226', delay = 0 }: { color?: string; delay?: number }) {
  const x = useRef(new Animated.Value(-16)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.delay(delay),
        Animated.parallel([
          Animated.timing(x, {
            toValue: 22,
            duration: 1200,
            easing: Easing.inOut(Easing.quad),
            useNativeDriver: true,
          }),
          Animated.sequence([
            Animated.timing(opacity, { toValue: 1, duration: 280, useNativeDriver: true }),
            Animated.timing(opacity, { toValue: 1, duration: 600, useNativeDriver: true }),
            Animated.timing(opacity, { toValue: 0, duration: 320, useNativeDriver: true }),
          ]),
        ]),
        Animated.timing(x, { toValue: -16, duration: 0, useNativeDriver: true }),
        Animated.delay(350),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [delay, opacity, x]);

  return (
    <Animated.View
      style={{
        position: 'absolute',
        width: 6,
        height: 6,
        borderRadius: 6,
        backgroundColor: color,
        opacity,
        transform: [{ translateX: x }],
      }}
    />
  );
}

/**
 * Confetti burst overlay triggered on Confirm Payment / Add Expense save.
 */
const CONFETTI_PIECES = [
  { tx: -90, ty: -120, color: '#BEF226', rot: '220deg' },
  { tx: -55, ty: -150, color: '#34D399', rot: '-180deg' },
  { tx: -18, ty: -170, color: '#FFFFFF', rot: '310deg' },
  { tx: 22, ty: -165, color: '#BEF226', rot: '-260deg' },
  { tx: 60, ty: -145, color: '#FBBF24', rot: '190deg' },
  { tx: 95, ty: -115, color: '#60A5FA', rot: '-210deg' },
  { tx: -72, ty: -75, color: '#F472B6', rot: '160deg' },
  { tx: 75, ty: -70, color: '#BEF226', rot: '-140deg' },
  { tx: 0, ty: -110, color: '#34D399', rot: '270deg' },
  { tx: -35, ty: -95, color: '#BEF226', rot: '-300deg' },
];

export function ConfettiBurst({ active }: { active: boolean }) {
  const progress = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!active) {
      progress.setValue(0);
      return;
    }
    progress.setValue(0);
    Animated.timing(progress, {
      toValue: 1,
      duration: 950,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  }, [active, progress]);

  if (!active) return null;

  return (
    <View pointerEvents="none" style={styles.confettiContainer}>
      {CONFETTI_PIECES.map((piece, idx) => (
        <Animated.View
          key={idx}
          style={{
            position: 'absolute',
            width: 8,
            height: 8,
            borderRadius: idx % 2 === 0 ? 4 : 2,
            backgroundColor: piece.color,
            opacity: progress.interpolate({ inputRange: [0, 0.75, 1], outputRange: [1, 1, 0] }),
            transform: [
              { translateX: progress.interpolate({ inputRange: [0, 1], outputRange: [0, piece.tx] }) },
              { translateY: progress.interpolate({ inputRange: [0, 1], outputRange: [0, piece.ty] }) },
              { scale: progress.interpolate({ inputRange: [0, 0.2, 1], outputRange: [0.4, 1.2, 0.5] }) },
              { rotate: progress.interpolate({ inputRange: [0, 1], outputRange: ['0deg', piece.rot] }) },
            ],
          }}
        />
      ))}
    </View>
  );
}

/**
 * Triggerable subtle bell wiggle matching Stitch `bellWiggle`.
 */
export function WiggleView({
  trigger,
  children,
  style,
}: {
  trigger: number;
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}) {
  const rotate = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (trigger === 0) return;
    rotate.setValue(0);
    Animated.sequence([
      Animated.timing(rotate, { toValue: -18, duration: 70, useNativeDriver: true }),
      Animated.timing(rotate, { toValue: 18, duration: 90, useNativeDriver: true }),
      Animated.timing(rotate, { toValue: -12, duration: 80, useNativeDriver: true }),
      Animated.timing(rotate, { toValue: 8, duration: 70, useNativeDriver: true }),
      Animated.timing(rotate, { toValue: 0, duration: 70, useNativeDriver: true }),
    ]).start();
  }, [rotate, trigger]);

  const deg = rotate.interpolate({ inputRange: [-20, 20], outputRange: ['-20deg', '20deg'] });

  return <Animated.View style={[style, { transform: [{ rotate: deg }] }]}>{children}</Animated.View>;
}

const styles = StyleSheet.create({
  confettiContainer: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: '45%',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 90,
  },
});
