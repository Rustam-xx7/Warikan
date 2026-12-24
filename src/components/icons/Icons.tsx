import React from 'react';
import { StyleSheet, View } from 'react-native';

interface IconProps {
  size?: number;
  color?: string;
}

/**
 * Pure React Native geometric icon primitives.
 * Crisp at every DPI on Android & iOS with zero native linking dependencies.
 */

export function HomeIcon({ size = 20, color = '#FFFFFF' }: IconProps) {
  const roof = size * 0.56;
  return (
    <View style={[styles.center, { width: size, height: size }]}>
      <View
        style={{
          width: roof,
          height: roof,
          borderTopWidth: 2,
          borderLeftWidth: 2,
          borderColor: color,
          transform: [{ rotate: '45deg' }, { translateY: size * 0.14 }],
        }}
      />
      <View
        style={{
          width: size * 0.62,
          height: size * 0.44,
          borderWidth: 2,
          borderTopWidth: 0,
          borderColor: color,
          borderBottomLeftRadius: 3,
          borderBottomRightRadius: 3,
          marginTop: -size * 0.16,
          alignItems: 'center',
          justifyContent: 'flex-end',
        }}>
        <View
          style={{
            width: size * 0.18,
            height: size * 0.22,
            borderWidth: 1.5,
            borderBottomWidth: 0,
            borderColor: color,
            borderTopLeftRadius: 2,
            borderTopRightRadius: 2,
          }}
        />
      </View>
    </View>
  );
}

export function GridIcon({ size = 20, color = '#FFFFFF' }: IconProps) {
  const cell = size * 0.34;
  const gap = size * 0.14;
  return (
    <View style={{ width: size, height: size, flexWrap: 'wrap', flexDirection: 'row', gap, padding: size * 0.08 }}>
      {[0, 1, 2, 3].map(i => (
        <View
          key={i}
          style={{
            width: cell,
            height: cell,
            borderRadius: 3,
            borderWidth: 1.8,
            borderColor: color,
          }}
        />
      ))}
    </View>
  );
}

export function ReceiptIcon({ size = 20, color = '#FFFFFF' }: IconProps) {
  return (
    <View style={[styles.center, { width: size, height: size }]}>
      <View
        style={{
          width: size * 0.66,
          height: size * 0.8,
          borderWidth: 1.8,
          borderColor: color,
          borderRadius: 3,
          paddingHorizontal: size * 0.12,
          justifyContent: 'center',
          gap: size * 0.11,
        }}>
        <View style={{ height: 1.8, backgroundColor: color, borderRadius: 1 }} />
        <View style={{ height: 1.8, width: '75%', backgroundColor: color, borderRadius: 1 }} />
        <View style={{ height: 1.8, width: '55%', backgroundColor: color, borderRadius: 1 }} />
      </View>
    </View>
  );
}

export function PlusIcon({ size = 22, color = '#111700' }: IconProps) {
  const stroke = Math.max(2.4, size * 0.13);
  return (
    <View style={[styles.center, { width: size, height: size }]}>
      <View
        style={{
          position: 'absolute',
          width: size * 0.72,
          height: stroke,
          borderRadius: stroke,
          backgroundColor: color,
        }}
      />
      <View
        style={{
          position: 'absolute',
          width: stroke,
          height: size * 0.72,
          borderRadius: stroke,
          backgroundColor: color,
        }}
      />
    </View>
  );
}

export function SettleIcon({ size = 20, color = '#FFFFFF' }: IconProps) {
  return (
    <View style={[styles.center, { width: size, height: size }]}>
      <View
        style={{
          width: size * 0.68,
          height: size * 0.34,
          borderTopWidth: 2,
          borderRightWidth: 2,
          borderColor: color,
          borderTopRightRadius: 4,
          transform: [{ translateY: -size * 0.08 }],
        }}
      />
      <View
        style={{
          width: size * 0.68,
          height: size * 0.34,
          borderBottomWidth: 2,
          borderLeftWidth: 2,
          borderColor: color,
          borderBottomLeftRadius: 4,
          transform: [{ translateY: size * 0.04 }],
        }}
      />
    </View>
  );
}

export function UserIcon({ size = 20, color = '#FFFFFF' }: IconProps) {
  return (
    <View style={[styles.center, { width: size, height: size, gap: 2 }]}>
      <View
        style={{
          width: size * 0.34,
          height: size * 0.34,
          borderRadius: size,
          borderWidth: 1.8,
          borderColor: color,
        }}
      />
      <View
        style={{
          width: size * 0.64,
          height: size * 0.28,
          borderTopLeftRadius: size,
          borderTopRightRadius: size,
          borderWidth: 1.8,
          borderBottomWidth: 0,
          borderColor: color,
        }}
      />
    </View>
  );
}

export function BellIcon({ size = 20, color = '#FFFFFF' }: IconProps) {
  return (
    <View style={[styles.center, { width: size, height: size }]}>
      <View
        style={{
          width: size * 0.56,
          height: size * 0.56,
          borderTopLeftRadius: size * 0.32,
          borderTopRightRadius: size * 0.32,
          borderWidth: 1.8,
          borderColor: color,
          borderBottomWidth: 0,
        }}
      />
      <View
        style={{
          width: size * 0.72,
          height: 2,
          backgroundColor: color,
          borderRadius: 1,
        }}
      />
      <View
        style={{
          width: size * 0.2,
          height: size * 0.14,
          borderBottomLeftRadius: size,
          borderBottomRightRadius: size,
          backgroundColor: color,
          marginTop: 1,
        }}
      />
    </View>
  );
}

export function ArrowLeftIcon({ size = 18, color = '#FFFFFF' }: IconProps) {
  return (
    <View style={[styles.center, { width: size, height: size }]}>
      <View
        style={{
          width: size * 0.44,
          height: size * 0.44,
          borderLeftWidth: 2,
          borderBottomWidth: 2,
          borderColor: color,
          transform: [{ rotate: '45deg' }, { translateX: size * 0.08 }],
        }}
      />
      <View
        style={{
          position: 'absolute',
          width: size * 0.62,
          height: 2,
          borderRadius: 1,
          backgroundColor: color,
          transform: [{ translateX: size * 0.05 }],
        }}
      />
    </View>
  );
}

export function ArrowRightIcon({ size = 18, color = '#111700' }: IconProps) {
  return (
    <View style={[styles.center, { width: size, height: size }]}>
      <View
        style={{
          width: size * 0.42,
          height: size * 0.42,
          borderRightWidth: 2,
          borderTopWidth: 2,
          borderColor: color,
          transform: [{ rotate: '45deg' }, { translateX: -size * 0.05 }],
        }}
      />
      <View
        style={{
          position: 'absolute',
          width: size * 0.62,
          height: 2,
          borderRadius: 1,
          backgroundColor: color,
          transform: [{ translateX: -size * 0.05 }],
        }}
      />
    </View>
  );
}

export function ChevronDownIcon({ size = 14, color = '#9CB09B' }: IconProps) {
  return (
    <View style={[styles.center, { width: size, height: size }]}>
      <View
        style={{
          width: size * 0.5,
          height: size * 0.5,
          borderRightWidth: 1.8,
          borderBottomWidth: 1.8,
          borderColor: color,
          transform: [{ rotate: '45deg' }, { translateY: -size * 0.14 }],
        }}
      />
    </View>
  );
}

export function ChevronRightIcon({ size = 14, color = '#9CB09B' }: IconProps) {
  return (
    <View style={[styles.center, { width: size, height: size }]}>
      <View
        style={{
          width: size * 0.46,
          height: size * 0.46,
          borderRightWidth: 1.8,
          borderTopWidth: 1.8,
          borderColor: color,
          transform: [{ rotate: '45deg' }, { translateX: -size * 0.1 }],
        }}
      />
    </View>
  );
}

export function CheckIcon({ size = 14, color = '#111700' }: IconProps) {
  return (
    <View style={[styles.center, { width: size, height: size }]}>
      <View
        style={{
          width: size * 0.62,
          height: size * 0.34,
          borderLeftWidth: 2.2,
          borderBottomWidth: 2.2,
          borderColor: color,
          transform: [{ rotate: '-45deg' }, { translateY: -size * 0.08 }],
        }}
      />
    </View>
  );
}

export function CloseIcon({ size = 16, color = '#FFFFFF' }: IconProps) {
  return (
    <View style={[styles.center, { width: size, height: size }]}>
      <View
        style={{
          position: 'absolute',
          width: size * 0.72,
          height: 2,
          borderRadius: 1,
          backgroundColor: color,
          transform: [{ rotate: '45deg' }],
        }}
      />
      <View
        style={{
          position: 'absolute',
          width: size * 0.72,
          height: 2,
          borderRadius: 1,
          backgroundColor: color,
          transform: [{ rotate: '-45deg' }],
        }}
      />
    </View>
  );
}

export function SearchIcon({ size = 18, color = '#9CB09B' }: IconProps) {
  return (
    <View style={[styles.center, { width: size, height: size }]}>
      <View
        style={{
          width: size * 0.62,
          height: size * 0.62,
          borderRadius: size,
          borderWidth: 1.8,
          borderColor: color,
          transform: [{ translateX: -size * 0.08 }, { translateY: -size * 0.08 }],
        }}
      />
      <View
        style={{
          position: 'absolute',
          width: size * 0.3,
          height: 1.8,
          borderRadius: 1,
          backgroundColor: color,
          transform: [{ translateX: size * 0.24 }, { translateY: size * 0.24 }, { rotate: '45deg' }],
        }}
      />
    </View>
  );
}

export function ChartBarsIcon({ size = 18, color = '#FFFFFF' }: IconProps) {
  return (
    <View
      style={{
        width: size,
        height: size,
        flexDirection: 'row',
        alignItems: 'flex-end',
        justifyContent: 'space-between',
        paddingHorizontal: size * 0.1,
        paddingVertical: size * 0.12,
      }}>
      <View style={{ width: size * 0.2, height: size * 0.42, backgroundColor: color, borderRadius: 2 }} />
      <View style={{ width: size * 0.2, height: size * 0.76, backgroundColor: color, borderRadius: 2 }} />
      <View style={{ width: size * 0.2, height: size * 0.56, backgroundColor: color, borderRadius: 2 }} />
    </View>
  );
}

export function ShieldIcon({ size = 18, color = '#BEF226' }: IconProps) {
  return (
    <View style={[styles.center, { width: size, height: size }]}>
      <View
        style={{
          width: size * 0.66,
          height: size * 0.76,
          borderWidth: 1.8,
          borderColor: color,
          borderTopLeftRadius: size * 0.18,
          borderTopRightRadius: size * 0.18,
          borderBottomLeftRadius: size * 0.36,
          borderBottomRightRadius: size * 0.36,
          alignItems: 'center',
          justifyContent: 'center',
        }}>
        <View style={{ width: size * 0.18, height: size * 0.18, borderRadius: size, backgroundColor: color }} />
      </View>
    </View>
  );
}

export function FilterIcon({ size = 18, color = '#FFFFFF' }: IconProps) {
  return (
    <View style={{ width: size, height: size, justifyContent: 'center', gap: size * 0.16, paddingHorizontal: 2 }}>
      <View style={{ height: 1.8, backgroundColor: color, borderRadius: 1 }} />
      <View style={{ height: 1.8, width: '72%', backgroundColor: color, borderRadius: 1, alignSelf: 'center' }} />
      <View style={{ height: 1.8, width: '44%', backgroundColor: color, borderRadius: 1, alignSelf: 'center' }} />
    </View>
  );
}

export function QrMiniIcon({ size = 18, color = '#FFFFFF' }: IconProps) {
  const b = size * 0.36;
  return (
    <View style={{ width: size, height: size, flexWrap: 'wrap', flexDirection: 'row', gap: size * 0.14, padding: size * 0.07 }}>
      <View style={{ width: b, height: b, borderWidth: 1.8, borderColor: color, borderRadius: 2 }} />
      <View style={{ width: b, height: b, borderWidth: 1.8, borderColor: color, borderRadius: 2 }} />
      <View style={{ width: b, height: b, borderWidth: 1.8, borderColor: color, borderRadius: 2 }} />
      <View style={{ width: b, height: b, backgroundColor: color, borderRadius: 2 }} />
    </View>
  );
}

export function ZapIcon({ size = 16, color = '#111700' }: IconProps) {
  return (
    <View style={[styles.center, { width: size, height: size }]}>
      <View
        style={{
          width: size * 0.48,
          height: size * 0.42,
          borderTopWidth: 2.2,
          borderLeftWidth: 2.2,
          borderColor: color,
          transform: [{ skewX: '-22deg' }, { translateY: -size * 0.12 }],
        }}
      />
      <View
        style={{
          width: size * 0.48,
          height: size * 0.42,
          borderBottomWidth: 2.2,
          borderRightWidth: 2.2,
          borderColor: color,
          transform: [{ skewX: '-22deg' }, { translateY: -size * 0.22 }],
        }}
      />
    </View>
  );
}

export function CategoryIconGlyph({
  category,
  size = 18,
  color = '#BEF226',
}: {
  category: string;
  size?: number;
  color?: string;
}) {
  switch (category) {
    case 'groceries':
      return (
        <View style={[styles.center, { width: size, height: size }]}>
          <View
            style={{
              width: size * 0.72,
              height: size * 0.52,
              borderWidth: 1.8,
              borderColor: color,
              borderRadius: 3,
              borderTopLeftRadius: 1,
            }}
          />
          <View style={{ flexDirection: 'row', gap: size * 0.28, marginTop: 2 }}>
            <View style={{ width: 3.5, height: 3.5, borderRadius: 2, backgroundColor: color }} />
            <View style={{ width: 3.5, height: 3.5, borderRadius: 2, backgroundColor: color }} />
          </View>
        </View>
      );
    case 'internet':
      return (
        <View style={[styles.center, { width: size, height: size }]}>
          <View
            style={{
              width: size * 0.8,
              height: size * 0.4,
              borderTopWidth: 2,
              borderLeftWidth: 1,
              borderRightWidth: 1,
              borderColor: color,
              borderTopLeftRadius: size,
              borderTopRightRadius: size,
            }}
          />
          <View
            style={{
              width: size * 0.48,
              height: size * 0.24,
              borderTopWidth: 2,
              borderColor: color,
              borderTopLeftRadius: size,
              borderTopRightRadius: size,
              marginTop: -size * 0.14,
            }}
          />
          <View style={{ width: 4, height: 4, borderRadius: 2, backgroundColor: color, marginTop: 1 }} />
        </View>
      );
    case 'utilities':
      return <ZapIcon size={size} color={color} />;
    case 'rent':
      return <HomeIcon size={size} color={color} />;
    case 'dining':
      return (
        <View style={[styles.center, { width: size, height: size, gap: 2.5 }]}>
          <View style={{ width: size * 0.72, height: size * 0.22, borderTopLeftRadius: size, borderTopRightRadius: size, borderWidth: 1.8, borderColor: color }} />
          <View style={{ width: size * 0.78, height: 2, backgroundColor: color, borderRadius: 1 }} />
          <View style={{ width: size * 0.72, height: size * 0.16, borderBottomLeftRadius: 4, borderBottomRightRadius: 4, borderWidth: 1.8, borderColor: color }} />
        </View>
      );
    default:
      return <ReceiptIcon size={size} color={color} />;
  }
}

export function SunIcon({ size = 18, color = '#BEF226' }: IconProps) {
  const core = size * 0.44;
  return (
    <View style={[styles.center, { width: size, height: size }]}>
      <View
        style={{
          width: core,
          height: core,
          borderRadius: core,
          backgroundColor: color,
        }}
      />
      {[0, 45, 90, 135].map(deg => (
        <View
          key={deg}
          style={{
            position: 'absolute',
            width: size * 0.88,
            height: 2,
            borderRadius: 1,
            flexDirection: 'row',
            justifyContent: 'space-between',
            transform: [{ rotate: `${deg}deg` }],
          }}>
          <View style={{ width: size * 0.14, height: 2, borderRadius: 1, backgroundColor: color }} />
          <View style={{ width: size * 0.14, height: 2, borderRadius: 1, backgroundColor: color }} />
        </View>
      ))}
    </View>
  );
}

export function MoonIcon({
  size = 18,
  color = '#BEF226',
  cutoutColor = '#171F18',
}: IconProps & { cutoutColor?: string }) {
  return (
    <View style={[styles.center, { width: size, height: size }]}>
      <View
        style={{
          width: size * 0.68,
          height: size * 0.68,
          borderRadius: size,
          backgroundColor: color,
          overflow: 'hidden',
        }}>
        <View
          style={{
            position: 'absolute',
            width: size * 0.54,
            height: size * 0.54,
            borderRadius: size,
            top: -size * 0.1,
            right: -size * 0.14,
            backgroundColor: cutoutColor,
          }}
        />
      </View>
    </View>
  );
}

export function CameraIcon({ size = 14, color = '#111700' }: IconProps) {
  return (
    <View style={[styles.center, { width: size, height: size }]}>
      <View
        style={{
          width: size * 0.36,
          height: size * 0.16,
          backgroundColor: color,
          borderTopLeftRadius: 2,
          borderTopRightRadius: 2,
          marginBottom: -1,
        }}
      />
      <View
        style={{
          width: size * 0.86,
          height: size * 0.58,
          borderRadius: 2.5,
          borderWidth: 1.6,
          borderColor: color,
          alignItems: 'center',
          justifyContent: 'center',
        }}>
        <View
          style={{
            width: size * 0.28,
            height: size * 0.28,
            borderRadius: size,
            borderWidth: 1.5,
            borderColor: color,
          }}
        />
      </View>
    </View>
  );
}

export function LockIcon({ size = 18, color = '#9CB09B' }: IconProps) {
  return (
    <View style={[styles.center, { width: size, height: size }]}>
      <View
        style={{
          width: size * 0.42,
          height: size * 0.32,
          borderTopLeftRadius: size,
          borderTopRightRadius: size,
          borderWidth: 1.8,
          borderBottomWidth: 0,
          borderColor: color,
          marginBottom: -1,
        }}
      />
      <View
        style={{
          width: size * 0.64,
          height: size * 0.46,
          borderRadius: 3,
          borderWidth: 1.8,
          borderColor: color,
          alignItems: 'center',
          justifyContent: 'center',
        }}>
        <View style={{ width: 3, height: 3, borderRadius: 2, backgroundColor: color }} />
      </View>
    </View>
  );
}

export function LogoutIcon({ size = 16, color = '#FFFFFF' }: IconProps) {
  return (
    <View style={[styles.center, { width: size, height: size, flexDirection: 'row' }]}>
      <View
        style={{
          width: size * 0.44,
          height: size * 0.72,
          borderWidth: 1.8,
          borderRightWidth: 0,
          borderColor: color,
          borderTopLeftRadius: 3,
          borderBottomLeftRadius: 3,
        }}
      />
      <View
        style={{
          width: size * 0.36,
          height: 1.8,
          backgroundColor: color,
          marginLeft: -size * 0.14,
        }}
      />
      <View
        style={{
          width: size * 0.24,
          height: size * 0.24,
          borderTopWidth: 1.8,
          borderRightWidth: 1.8,
          borderColor: color,
          transform: [{ rotate: '45deg' }, { translateX: -size * 0.16 }],
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  center: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
