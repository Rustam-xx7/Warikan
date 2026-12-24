import React, { useEffect, useMemo, useRef } from 'react';
import { Animated, Easing, StyleSheet, View } from 'react-native';
import { useTheme } from '../../theme/ThemeContext';
import { HomeIcon } from '../icons/Icons';

/**
 * Crisp geometric QR matrix with signature animated electric-lime laser scan beam.
 */
export function QrCodeView({
  seed = 'SUN-402',
  size = 188,
  showLaser = true,
  centerIcon,
}: {
  seed?: string;
  size?: number;
  showLaser?: boolean;
  centerIcon?: React.ReactNode;
}) {
  const { colors } = useTheme();
  const scanY = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!showLaser) return;
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(scanY, {
          toValue: 1,
          duration: 2100,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(scanY, {
          toValue: 0,
          duration: 2100,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [scanY, showLaser]);

  const gridCount = 13;
  const padding = Math.round(size * 0.085);
  const inner = size - padding * 2;
  const cell = inner / gridCount;

  const matrix = useMemo(() => {
    let hash = 7;
    for (let i = 0; i < seed.length; i++) {
      hash = (hash * 31 + seed.charCodeAt(i)) % 9973;
    }
    const cells: boolean[][] = [];
    for (let r = 0; r < gridCount; r++) {
      const row: boolean[] = [];
      for (let c = 0; c < gridCount; c++) {
        // Reserve 3 corners for crisp finder patterns
        const inTopLeft = r < 4 && c < 4;
        const inTopRight = r < 4 && c >= gridCount - 4;
        const inBottomLeft = r >= gridCount - 4 && c < 4;
        const inCenter = r >= 5 && r <= 7 && c >= 5 && c <= 7;
        if (inTopLeft || inTopRight || inBottomLeft || inCenter) {
          row.push(false);
        } else {
          hash = (hash * 73 + r * 17 + c * 29 + 11) % 9973;
          row.push(hash % 11 > 4);
        }
      }
      cells.push(row);
    }
    return cells;
  }, [seed]);

  const renderFinder = (top: number, left: number) => {
    const fSize = cell * 3.15;
    return (
      <View
        style={{
          position: 'absolute',
          top,
          left,
          width: fSize,
          height: fSize,
          borderRadius: 6,
          borderWidth: Math.max(3, cell * 0.55),
          borderColor: colors.qrFg,
          alignItems: 'center',
          justifyContent: 'center',
        }}>
        <View
          style={{
            width: fSize * 0.42,
            height: fSize * 0.42,
            borderRadius: 3,
            backgroundColor: colors.qrFg,
          }}
        />
      </View>
    );
  };

  const laserTranslate = scanY.interpolate({
    inputRange: [0, 1],
    outputRange: [8, size - 14],
  });

  return (
    <View
      style={[
        styles.container,
        {
          width: size,
          height: size,
          borderRadius: 24,
          backgroundColor: colors.qrBg,
          padding,
        },
      ]}>
      <View style={{ width: inner, height: inner }}>
        {matrix.map((row, r) => (
          <View key={r} style={styles.row}>
            {row.map((filled, c) => (
              <View
                key={c}
                style={{
                  width: cell,
                  height: cell,
                  padding: 0.9,
                }}>
                {filled ? (
                  <View
                    style={{
                      flex: 1,
                      borderRadius: 2.2,
                      backgroundColor: colors.qrFg,
                    }}
                  />
                ) : null}
              </View>
            ))}
          </View>
        ))}

        {renderFinder(0, 0)}
        {renderFinder(0, inner - cell * 3.15)}
        {renderFinder(inner - cell * 3.15, 0)}

        <View
          style={[
            styles.centerBadge,
            {
              width: cell * 3.1,
              height: cell * 3.1,
              borderRadius: cell * 3.1,
              top: (inner - cell * 3.1) / 2,
              left: (inner - cell * 3.1) / 2,
              backgroundColor: colors.lime,
              borderColor: colors.qrBg,
            },
          ]}>
          {centerIcon || <HomeIcon size={Math.round(cell * 1.6)} color={colors.onLime} />}
        </View>
      </View>

      {showLaser ? (
        <Animated.View
          pointerEvents="none"
          style={[
            styles.laser,
            {
              backgroundColor: colors.lime,
              transform: [{ translateY: laserTranslate }],
            },
          ]}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    alignSelf: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.3,
    shadowRadius: 22,
    elevation: 8,
  },
  row: {
    flexDirection: 'row',
  },
  centerBadge: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3.5,
  },
  laser: {
    position: 'absolute',
    top: 0,
    left: 10,
    right: 10,
    height: 3.5,
    borderRadius: 4,
    opacity: 0.9,
    shadowColor: '#BEF226',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 10,
    elevation: 6,
  },
});
