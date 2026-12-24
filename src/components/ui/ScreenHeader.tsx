import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useApp } from '../../state/AppContext';
import { useTheme } from '../../theme/ThemeContext';
import { spacing, typography } from '../../theme/tokens';
import { WiggleView } from '../animated/MotionPrimitives';
import { ArrowLeftIcon, BellIcon, HomeIcon, UserIcon } from '../icons/Icons';

export function ScreenHeader({
  title,
  subtitle,
  showBack = false,
  showBrand = false,
  showBell = false,
  showProfile = true,
  rightSlot,
  onBack,
}: {
  title: string;
  subtitle?: string;
  showBack?: boolean;
  showBrand?: boolean;
  showBell?: boolean;
  showProfile?: boolean;
  rightSlot?: React.ReactNode;
  onBack?: () => void;
}) {
  const { colors } = useTheme();
  const { goBack, navigate, showToast } = useApp();
  const [wiggle, setWiggle] = useState(0);

  return (
    <View style={[styles.container, { paddingHorizontal: spacing.margin }]}>
      <View style={styles.left}>
        {showBack ? (
          <Pressable
            accessibilityLabel="Go back"
            onPress={onBack || goBack}
            style={({ pressed }) => [
              styles.circleBtn,
              {
                backgroundColor: colors.surfaceCard,
                borderColor: colors.borderStrong,
                transform: [{ scale: pressed ? 0.92 : 1 }],
              },
            ]}>
            <ArrowLeftIcon size={18} color={colors.textPrimary} />
          </Pressable>
        ) : showBrand ? (
          <View
            style={[
              styles.brandBadge,
              { backgroundColor: colors.limeSoftBg, borderColor: colors.limeBorder },
            ]}>
            <HomeIcon size={18} color={colors.mode === 'dark' ? colors.lime : '#3F5500'} />
          </View>
        ) : null}

        <View style={styles.titleWrap}>
          <Text numberOfLines={1} style={[typography.h3, { color: colors.textPrimary }]}>
            {title}
          </Text>
          {subtitle ? (
            <Text numberOfLines={1} style={[typography.labelSm, { color: colors.textSecondary }]}>
              {subtitle}
            </Text>
          ) : null}
        </View>
      </View>

      <View style={styles.right}>
        {rightSlot}
        {showBell ? (
          <Pressable
            accessibilityLabel="Notifications"
            onPress={() => {
              setWiggle(n => n + 1);
              showToast('No new alerts — 2 pending splits');
            }}
            style={({ pressed }) => [
              styles.circleBtn,
              {
                backgroundColor: colors.surfaceCard,
                borderColor: colors.borderStrong,
                transform: [{ scale: pressed ? 0.92 : 1 }],
              },
            ]}>
            <WiggleView trigger={wiggle}>
              <BellIcon size={18} color={colors.textPrimary} />
            </WiggleView>
            <View style={[styles.notifDot, { backgroundColor: colors.lime, borderColor: colors.canvas }]} />
          </Pressable>
        ) : null}
        {showProfile ? (
          <Pressable
            accessibilityLabel="Profile"
            onPress={() => navigate('ProfileUpiSettings')}
            style={({ pressed }) => [
              styles.circleBtn,
              {
                backgroundColor: colors.limeSoftBg,
                borderColor: colors.limeBorder,
                transform: [{ scale: pressed ? 0.92 : 1 }],
              },
            ]}>
            <UserIcon size={17} color={colors.mode === 'dark' ? colors.lime : '#3F5500'} />
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 60,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: 12,
  },
  titleWrap: {
    flex: 1,
  },
  right: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  circleBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandBadge: {
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  notifDot: {
    position: 'absolute',
    top: 8,
    right: 9,
    width: 8,
    height: 8,
    borderRadius: 4,
    borderWidth: 1.5,
  },
});
