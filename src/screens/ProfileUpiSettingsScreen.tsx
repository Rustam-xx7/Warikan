import React, { useRef } from 'react';
import { Animated, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { FadeSlideUp } from '../components/animated/MotionPrimitives';
import {
  BellIcon,
  CameraIcon,
  ChevronRightIcon,
  LockIcon,
  LogoutIcon,
  MoonIcon,
  QrMiniIcon,
  SunIcon,
  UserIcon,
} from '../components/icons/Icons';
import { Avatar, AvatarStack } from '../components/ui/Avatar';
import { Badge } from '../components/ui/Badge';
import { ClayCard } from '../components/ui/ClayCard';
import { QrCodeView } from '../components/ui/QrCodeView';
import { ScreenHeader } from '../components/ui/ScreenHeader';
import { TactileButton } from '../components/ui/TactileButton';
import { ToggleSwitch } from '../components/ui/ToggleSwitch';
import { useApp } from '../state/AppContext';
import { useTheme } from '../theme/ThemeContext';
import { radius, spacing, typography } from '../theme/tokens';

export function ProfileUpiSettingsScreen() {
  const {
    members,
    activeRoom,
    autoEmbedQr,
    setAutoEmbedQr,
    biometricsEnabled,
    setBiometricsEnabled,
    notificationsEnabled,
    setNotificationsEnabled,
    currency,
    cycleCurrency,
    navigate,
    resetTo,
    showToast,
  } = useApp();
  const { colors, mode, setThemeMode, toggleTheme } = useTheme();
  const insets = useSafeAreaInsets();
  const themeBtnScale = useRef(new Animated.Value(1)).current;

  const isDark = mode === 'dark';
  const me = members.find(m => m.isCurrentUser) || members[0];

  const handleSelectTheme = (next: 'dark' | 'light') => {
    if (next === mode) return;
    Animated.sequence([
      Animated.timing(themeBtnScale, { toValue: 0.94, duration: 80, useNativeDriver: true }),
      Animated.spring(themeBtnScale, { toValue: 1, speed: 28, bounciness: 8, useNativeDriver: true }),
    ]).start();
    setThemeMode(next);
    showToast(next === 'dark' ? 'Switched to Dark Mode' : 'Switched to Light Mode');
  };

  const handleQuickToggleTheme = () => {
    const next = isDark ? 'light' : 'dark';
    toggleTheme();
    showToast(next === 'dark' ? 'Switched to Dark Mode' : 'Switched to Light Mode');
  };

  return (
    <View style={[styles.screen, { backgroundColor: colors.canvas, paddingTop: Math.max(insets.top, 8) }]}>
      <ScreenHeader
        title="WariKan"
        subtitle="Profile & UPI Settings"
        showBrand
        showBell
        showProfile={false}
        rightSlot={
          <Pressable
            accessibilityLabel="Switch theme"
            onPress={handleQuickToggleTheme}
            style={({ pressed }) => [
              styles.headerThemeBtn,
              {
                backgroundColor: isDark ? colors.limeSoftBg : colors.surfaceCard,
                borderColor: isDark ? colors.limeBorder : colors.borderStrong,
                transform: [{ scale: pressed ? 0.92 : 1 }],
              },
            ]}>
            {isDark ? (
              <SunIcon size={15} color={colors.lime} />
            ) : (
              <MoonIcon size={15} color={colors.textPrimary} cutoutColor={colors.surfaceCard} />
            )}
            <Text
              style={[
                typography.labelSm,
                { color: isDark ? colors.lime : colors.textPrimary },
              ]}>
              {isDark ? 'Light' : 'Dark'}
            </Text>
          </Pressable>
        }
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: spacing.margin,
          paddingTop: 6,
          paddingBottom: Math.max(insets.bottom, 16) + 108,
          gap: 16,
        }}>
        {/* User Profile Header Card */}
        <FadeSlideUp delay={0}>
          <ClayCard padding={18} borderRadius={radius.xxl}>
            <View style={styles.profileTop}>
              <Avatar
                initials={me.initials}
                color={me.color}
                size={68}
                ring
                badge={
                  <Pressable
                    onPress={() => showToast('Avatar picker connects with device photos')}
                    style={[
                      styles.camBadge,
                      { backgroundColor: colors.lime, borderColor: colors.surfaceCard },
                    ]}>
                    <CameraIcon size={12} color={colors.onLime} />
                  </Pressable>
                }
              />
              <View style={{ flex: 1 }}>
                <View style={styles.nameRow}>
                  <Text style={[typography.h3, { color: colors.textPrimary, fontSize: 19 }]}>
                    {me.name}
                  </Text>
                  <Badge label="ADMIN" tone="lime" leftDot />
                </View>
                <Text style={[typography.body, { color: colors.textSecondary, marginTop: 2, fontSize: 13 }]}>
                  {me.email}
                </Text>
                <View style={styles.metaChips}>
                  <Badge label="✓ KYC Verified" tone="mint" />
                  <Text style={[typography.labelSm, { color: colors.textMuted }]}>Apt #402</Text>
                </View>
              </View>
            </View>

            <View style={styles.statsGrid}>
              {[
                { val: '42', label: 'SETTLED', accent: false },
                { val: '99% ⚡', label: 'TRUST SCORE', accent: true },
                { val: '7 mos', label: 'NEST LIFE', accent: false },
              ].map(stat => (
                <View
                  key={stat.label}
                  style={[
                    styles.statTile,
                    {
                      backgroundColor: isDark ? colors.surfaceInput : colors.surfaceCardHigh,
                      borderColor: colors.border,
                    },
                  ]}>
                  <Text
                    style={[
                      typography.h3,
                      {
                        color: stat.accent
                          ? isDark
                            ? colors.lime
                            : '#3F5500'
                          : colors.textPrimary,
                      },
                    ]}>
                    {stat.val}
                  </Text>
                  <Text style={[typography.labelSm, { color: colors.textMuted, marginTop: 3 }]}>
                    {stat.label}
                  </Text>
                </View>
              ))}
            </View>
          </ClayCard>
        </FadeSlideUp>

        {/* Dedicated Dark / Light Mode Switcher Card */}
        <FadeSlideUp delay={50}>
          <Animated.View style={{ transform: [{ scale: themeBtnScale }] }}>
            <ClayCard padding={16} borderRadius={radius.xxl} active>
              <View style={styles.themeCardHead}>
                <View
                  style={[
                    styles.themeIconOrb,
                    { backgroundColor: isDark ? colors.limeSoftBg : colors.surfaceCardHigh },
                  ]}>
                  {isDark ? (
                    <MoonIcon size={18} color={colors.lime} cutoutColor={colors.surfaceCardHigh} />
                  ) : (
                    <SunIcon size={18} color="#4E6700" />
                  )}
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={[typography.h3, { color: colors.textPrimary, fontSize: 16 }]}>
                    Appearance
                  </Text>
                  <Text style={[typography.labelSm, { color: colors.textSecondary, marginTop: 1 }]}>
                    {isDark
                      ? 'Obsidian & Electric Lime Dark Theme'
                      : 'Soft-Clay Mint Light Theme'}
                  </Text>
                </View>
                <Badge label={isDark ? 'DARK' : 'LIGHT'} tone="lime" leftDot />
              </View>

              <View
                style={[
                  styles.themeSegment,
                  {
                    backgroundColor: isDark ? colors.surfaceInput : colors.surfaceCardHigh,
                    borderColor: colors.border,
                  },
                ]}>
                <Pressable
                  accessibilityLabel="Switch to Dark Mode"
                  onPress={() => handleSelectTheme('dark')}
                  style={[
                    styles.themeSegBtn,
                    isDark && {
                      backgroundColor: colors.lime,
                    },
                  ]}>
                  <MoonIcon
                    size={15}
                    color={isDark ? colors.onLime : colors.textSecondary}
                    cutoutColor={isDark ? colors.lime : colors.surfaceCardHigh}
                  />
                  <Text
                    style={[
                      typography.labelLg,
                      { color: isDark ? colors.onLime : colors.textSecondary },
                    ]}>
                    Dark Mode
                  </Text>
                </Pressable>

                <Pressable
                  accessibilityLabel="Switch to Light Mode"
                  onPress={() => handleSelectTheme('light')}
                  style={[
                    styles.themeSegBtn,
                    !isDark && {
                      backgroundColor: colors.lime,
                    },
                  ]}>
                  <SunIcon size={15} color={!isDark ? colors.onLime : colors.textSecondary} />
                  <Text
                    style={[
                      typography.labelLg,
                      { color: !isDark ? colors.onLime : colors.textSecondary },
                    ]}>
                    Light Mode
                  </Text>
                </Pressable>
              </View>
            </ClayCard>
          </Animated.View>
        </FadeSlideUp>

        {/* My UPI QR Hub (Matches Stitch dark obsidian recessed QR well) */}
        <FadeSlideUp delay={100}>
          <ClayCard variant="hero" padding={18} borderRadius={radius.xxl}>
            <View style={styles.qrHead}>
              <View style={styles.qrHeadLeft}>
                <View style={[styles.qrMiniOrb, { backgroundColor: 'rgba(190,242,38,0.12)' }]}>
                  <QrMiniIcon size={17} color={colors.lime} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={[typography.h3, { color: '#FFFFFF', fontSize: 17 }]}>
                    My UPI QR Hub
                  </Text>
                  <Text style={[typography.labelSm, { color: colors.textOnHeroSecondary }]}>
                    Instant settlements via NPCI Gateway
                  </Text>
                </View>
              </View>
              <Badge label="ACTIVE VPA" tone="lime" />
            </View>

            {/* Recessed dark well wrapping QR */}
            <View style={styles.qrWell}>
              <QrCodeView seed={me.upiId} size={186} showLaser />
              <Text style={[typography.labelSm, { color: colors.mint, textAlign: 'center', marginTop: 14 }]}>
                ●  Ready for Instant GooglePay, PhonePe & Paytm
              </Text>
            </View>

            <View style={styles.vpaRow}>
              <View style={styles.atOrb}>
                <Text style={[typography.labelMd, { color: '#FFFFFF' }]}>@</Text>
              </View>
              <Text numberOfLines={1} style={[typography.labelLg, { color: '#FFFFFF', flex: 1 }]}>
                {me.upiId}
              </Text>
              <Pressable
                onPress={() => showToast(`Copied ${me.upiId}`)}
                style={[styles.copyChip, { backgroundColor: colors.limeSoftBg, borderColor: colors.limeBorder }]}>
                <Text style={[typography.labelSm, { color: colors.lime }]}>Copy</Text>
              </Pressable>
            </View>

            <View style={styles.qrActions}>
              <Pressable
                onPress={() => showToast('Select a new QR image from gallery')}
                style={styles.qrBtn}>
                <Text style={[typography.labelMd, { color: '#FFFFFF' }]}>⇄  Replace QR</Text>
              </Pressable>
              <Pressable
                onPress={() => showToast('QR verified scannable!')}
                style={[styles.qrBtn, { borderColor: colors.limeBorder }]}>
                <Text style={[typography.labelMd, { color: colors.lime }]}>⌗  Test Scan</Text>
              </Pressable>
            </View>

            <View style={[styles.embedRow, { borderTopColor: 'rgba(255,255,255,0.08)' }]}>
              <View style={{ flex: 1 }}>
                <Text style={[typography.labelLg, { color: '#FFFFFF' }]}>
                  Auto-embed QR in Settle Up
                </Text>
                <Text style={[typography.labelSm, { color: colors.textOnHeroSecondary, marginTop: 2 }]}>
                  Display your QR automatically when roommates owe you
                </Text>
              </View>
              <ToggleSwitch value={autoEmbedQr} onValueChange={setAutoEmbedQr} />
            </View>
          </ClayCard>
        </FadeSlideUp>

        {/* Active Room Card */}
        <FadeSlideUp delay={160}>
          <ClayCard padding={16} borderRadius={radius.xxl}>
            <View style={styles.roomHead}>
              <View style={[styles.roomOrb, { backgroundColor: colors.limeSoftBg, borderColor: colors.limeBorder }]}>
                <Text style={{ fontSize: 18 }}>🏢</Text>
              </View>
              <View style={{ flex: 1 }}>
                <View style={styles.nameRow}>
                  <Text numberOfLines={1} style={[typography.h3, { color: colors.textPrimary, fontSize: 16 }]}>
                    {activeRoom.name}
                  </Text>
                  <Badge label="ACTIVE" tone="lime" leftDot />
                </View>
                <Text style={[typography.labelSm, { color: colors.textSecondary, marginTop: 3 }]}>
                  {activeRoom.subtitle}
                </Text>
              </View>
            </View>
            <View style={styles.roomBottom}>
              <AvatarStack members={members} max={3} size={32} />
              <Pressable
                onPress={() => navigate('RoomCreatedInvite')}
                style={[styles.inviteBtn, { backgroundColor: colors.lime }]}>
                <Text style={[typography.labelMd, { color: colors.onLime }]}>+ Invite</Text>
              </Pressable>
            </View>
          </ClayCard>
        </FadeSlideUp>

        {/* Settings & Security */}
        <FadeSlideUp delay={220}>
          <ClayCard padding={16} borderRadius={radius.xxl} style={{ gap: 10 }}>
            <Text style={[typography.h3, { color: colors.textPrimary, marginBottom: 4 }]}>
              Settings & Security
            </Text>

            <Pressable
              onPress={() => showToast('Profile editing connects to backend later')}
              style={[
                styles.settingRow,
                {
                  backgroundColor: colors.surfaceCardHigh,
                  borderColor: colors.border,
                },
              ]}>
              <View style={[styles.settingIconOrb, { backgroundColor: colors.surfaceCardHighest }]}>
                <UserIcon size={17} color={colors.textSecondary} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[typography.labelLg, { color: colors.textPrimary }]}>
                  Edit Personal Details
                </Text>
                <Text style={[typography.labelSm, { color: colors.textSecondary, marginTop: 2 }]}>
                  Name, Phone ({me.phone}), Emergency contact
                </Text>
              </View>
              <ChevronRightIcon size={15} color={colors.textMuted} />
            </Pressable>

            <Pressable
              onPress={cycleCurrency}
              style={[
                styles.settingRow,
                { backgroundColor: colors.surfaceCardHigh, borderColor: colors.border },
              ]}>
              <View style={[styles.settingIconOrb, { backgroundColor: colors.limeSoftBg }]}>
                <Text style={{ color: isDark ? colors.lime : '#3F5500', fontSize: 16, fontWeight: '800' }}>
                  {currency === 'INR' ? '₹' : currency === 'USD' ? '$' : '€'}
                </Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[typography.labelLg, { color: colors.textPrimary }]}>Primary Currency</Text>
                <Text style={[typography.labelSm, { color: colors.textSecondary, marginTop: 2 }]}>
                  Default ledger denomination
                </Text>
              </View>
              <Badge
                label={currency === 'INR' ? 'INR (₹)' : currency === 'USD' ? 'USD ($)' : 'EUR (€)'}
                tone="lime"
              />
            </Pressable>

            <View
              style={[
                styles.settingRow,
                { backgroundColor: colors.surfaceCardHigh, borderColor: colors.border },
              ]}>
              <View style={[styles.settingIconOrb, { backgroundColor: colors.mintBg }]}>
                <LockIcon size={16} color={colors.mint} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[typography.labelLg, { color: colors.textPrimary }]}>
                  Biometrics & Face ID
                </Text>
                <Text style={[typography.labelSm, { color: colors.textSecondary, marginTop: 2 }]}>
                  Mandatory for approving payouts
                </Text>
              </View>
              <ToggleSwitch value={biometricsEnabled} onValueChange={setBiometricsEnabled} />
            </View>

            <View
              style={[
                styles.settingRow,
                { backgroundColor: colors.surfaceCardHigh, borderColor: colors.border },
              ]}>
              <View style={[styles.settingIconOrb, { backgroundColor: colors.surfaceCardHighest }]}>
                <BellIcon size={16} color={colors.textSecondary} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[typography.labelLg, { color: colors.textPrimary }]}>
                  Split Notifications
                </Text>
                <Text style={[typography.labelSm, { color: colors.textSecondary, marginTop: 2 }]}>
                  Bill reminders & UPI payment receipts
                </Text>
              </View>
              <ToggleSwitch value={notificationsEnabled} onValueChange={setNotificationsEnabled} />
            </View>
          </ClayCard>
        </FadeSlideUp>

        {/* Danger Zone Card */}
        <FadeSlideUp delay={280}>
          <ClayCard padding={16} borderRadius={radius.xxl} style={{ gap: 10 }}>
            <Text style={[typography.labelLg, { color: colors.coral }]}>⚠  Danger Zone</Text>
            <TactileButton
              label={`Leave ${activeRoom.name}`}
              variant="danger"
              onPress={() => showToast('Settle pending balances before leaving', 'coral')}
            />
            <TactileButton
              label="Log Out of WariKan"
              variant="secondary"
              leftIcon={<LogoutIcon size={15} color={colors.textPrimary} />}
              onPress={() => {
                showToast('Logged out cleanly');
                resetTo('SplashWelcome');
              }}
            />
            <View style={styles.footerMeta}>
              <LockIcon size={12} color={colors.textMuted} />
              <Text style={[typography.labelSm, { color: colors.textMuted }]}>
                WariKan UI v2.4.9 • Frontend Preview Build
              </Text>
            </View>
          </ClayCard>
        </FadeSlideUp>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  headerThemeBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    height: 38,
    borderRadius: radius.full,
    borderWidth: 1,
  },
  profileTop: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  camBadge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 8, flexWrap: 'wrap' },
  metaChips: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 8 },
  statsGrid: { flexDirection: 'row', gap: 10, marginTop: 18 },
  statTile: {
    flex: 1,
    paddingVertical: 13,
    borderRadius: 18,
    borderWidth: 1,
    alignItems: 'center',
  },
  themeCardHead: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 14,
  },
  themeIconOrb: {
    width: 40,
    height: 40,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  themeSegment: {
    flexDirection: 'row',
    padding: 5,
    borderRadius: radius.full,
    borderWidth: 1,
    gap: 6,
  },
  themeSegBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 11,
    borderRadius: radius.full,
  },
  qrHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8 },
  qrHeadLeft: { flexDirection: 'row', alignItems: 'center', gap: 10, flex: 1 },
  qrMiniOrb: {
    width: 36,
    height: 36,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qrWell: {
    marginVertical: 16,
    backgroundColor: '#0B0F0C',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.06)',
    paddingVertical: 20,
    paddingHorizontal: 14,
    alignItems: 'center',
  },
  vpaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  atOrb: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.08)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  copyChip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: radius.full,
    borderWidth: 1,
  },
  qrActions: { flexDirection: 'row', gap: 10, marginTop: 10 },
  qrBtn: {
    flex: 1,
    paddingVertical: 11,
    borderRadius: radius.full,
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    alignItems: 'center',
  },
  embedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: 14,
    paddingTop: 14,
    borderTopWidth: 1,
  },
  roomHead: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  roomOrb: {
    width: 42,
    height: 42,
    borderRadius: 14,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  roomBottom: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 16,
  },
  inviteBtn: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: radius.full,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 13,
    borderRadius: 18,
    borderWidth: 1,
  },
  settingIconOrb: {
    width: 38,
    height: 38,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  footerMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginTop: 4,
  },
});
