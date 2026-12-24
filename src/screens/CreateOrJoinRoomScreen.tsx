import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { FadeSlideUp, PulseDot } from '../components/animated/MotionPrimitives';
import { ArrowRightIcon, CheckIcon, ChevronRightIcon, HomeIcon, QrMiniIcon } from '../components/icons/Icons';
import { Avatar } from '../components/ui/Avatar';
import { Badge } from '../components/ui/Badge';
import { ClayCard } from '../components/ui/ClayCard';
import { ScreenHeader } from '../components/ui/ScreenHeader';
import { TactileButton } from '../components/ui/TactileButton';
import { useApp } from '../state/AppContext';
import { useTheme } from '../theme/ThemeContext';
import { radius, spacing, typography } from '../theme/tokens';

export function CreateOrJoinRoomScreen() {
  const { navigate, resetTo, showToast } = useApp();
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const [roomCode, setRoomCode] = useState('SUN-402');

  const isValid = roomCode.trim().length >= 5;

  return (
    <View style={[styles.screen, { backgroundColor: colors.canvas, paddingTop: Math.max(insets.top, 8) }]}>
      <ScreenHeader title="Flatmate Hub" subtitle="STEP 1 OF 2" showBack showProfile={false} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{
          paddingHorizontal: spacing.margin,
          paddingTop: 8,
          paddingBottom: Math.max(insets.bottom, 20) + 24,
          gap: 16,
        }}>
        {/* User greeting chip */}
        <FadeSlideUp delay={0}>
          <View
            style={[
              styles.userChip,
              { backgroundColor: colors.surfaceCard, borderColor: colors.border },
            ]}>
            <Avatar initials="AM" color="#BEF226" size={26} />
            <Text style={[typography.labelMd, { color: colors.textPrimary }]}>Hey Alex 👋</Text>
            <View style={[styles.sepDot, { backgroundColor: colors.textMuted }]} />
            <Text style={[typography.labelSm, { color: colors.textSecondary }]}>APARTMENT 4B</Text>
          </View>
        </FadeSlideUp>

        <FadeSlideUp delay={80}>
          <Text style={[typography.h1, { color: colors.textPrimary }]}>Set Up Your Nest</Text>
          <Text style={[typography.bodyLg, { color: colors.textSecondary, marginTop: 4 }]}>
            Choose how you'd like to get started with your flatmates today.
          </Text>
        </FadeSlideUp>

        {/* Primary Card: Start New Room */}
        <FadeSlideUp delay={150}>
          <ClayCard variant="hero" padding={20} borderRadius={radius.xxl}>
            <View style={styles.cardTopRow}>
              <View style={[styles.iconTile, { backgroundColor: 'rgba(255,255,255,0.08)' }]}>
                <HomeIcon size={26} color={colors.lime} />
              </View>
              <View style={[styles.recBadge, { backgroundColor: 'rgba(190,242,38,0.16)', borderColor: colors.limeBorder }]}>
                <PulseDot size={6} color={colors.lime} />
                <Text style={[typography.labelSm, { color: colors.lime }]}>RECOMMENDED</Text>
              </View>
            </View>

            <Text style={[typography.h2, { color: colors.textOnHero, marginTop: 14 }]}>
              Start a New Room
            </Text>
            <Text style={[typography.body, { color: colors.textOnHeroSecondary, marginTop: 6 }]}>
              Set up an apartment ledger, add flatmates, and start logging shared rent, groceries & Wi-Fi with zero friction.
            </Text>

            <View
              style={[
                styles.checklist,
                { backgroundColor: 'rgba(0,0,0,0.28)', borderColor: 'rgba(255,255,255,0.08)' },
              ]}>
              {[
                'Instant one-tap invite links & QR',
                'Custom unequal or percentage split ratios',
                'UPI & instant peer settlement ready',
              ].map(line => (
                <View key={line} style={styles.checkRow}>
                  <View style={[styles.checkCircle, { backgroundColor: colors.lime }]}>
                    <CheckIcon size={10} color={colors.onLime} />
                  </View>
                  <Text style={[typography.labelMd, { color: '#FFFFFF', flex: 1 }]}>{line}</Text>
                </View>
              ))}
            </View>

            <TactileButton
              label="Create Room"
              pulse
              rightIcon={<ArrowRightIcon size={18} color={colors.onLime} />}
              onPress={() => navigate('CreateRoom')}
              style={{ marginTop: 16 }}
            />
          </ClayCard>
        </FadeSlideUp>

        {/* Secondary Card: Join Existing Room */}
        <FadeSlideUp delay={240}>
          <ClayCard padding={20} borderRadius={radius.xxl}>
            <View style={styles.cardTopRow}>
              <View style={[styles.iconTile, { backgroundColor: colors.mintBg }]}>
                <Text style={{ fontSize: 22 }}>🔑</Text>
              </View>
              <View style={styles.miniActions}>
                <Pressable
                  onPress={() => {
                    setRoomCode('SUN-402');
                    showToast('Pasted room code SUN-402');
                  }}
                  style={[styles.miniPill, { backgroundColor: colors.surfaceCardHigh, borderColor: colors.borderStrong }]}>
                  <Text style={[typography.labelSm, { color: colors.textSecondary }]}>PASTE</Text>
                </Pressable>
                <Pressable
                  onPress={() => showToast('QR Scanner ready on device camera')}
                  style={[styles.miniPill, { backgroundColor: colors.surfaceCardHigh, borderColor: colors.borderStrong }]}>
                  <QrMiniIcon size={12} color={colors.textSecondary} />
                  <Text style={[typography.labelSm, { color: colors.textSecondary }]}>SCAN QR</Text>
                </Pressable>
              </View>
            </View>

            <Text style={[typography.h2, { color: colors.textPrimary, marginTop: 14 }]}>
              Join Flatmates' Room
            </Text>
            <Text style={[typography.body, { color: colors.textSecondary, marginTop: 6 }]}>
              Have an invite code from your flatmate? Enter it below to sync automatically with their ledger.
            </Text>

            <View
              style={[
                styles.codeInputWrap,
                {
                  backgroundColor: colors.surfaceInput,
                  borderColor: isValid ? colors.mint : colors.borderStrong,
                },
              ]}>
              <TextInput
                value={roomCode}
                onChangeText={t => setRoomCode(t.toUpperCase())}
                maxLength={7}
                autoCapitalize="characters"
                placeholder="e.g. SUN-402"
                placeholderTextColor={colors.textMuted}
                style={[styles.codeInput, { color: colors.textPrimary }]}
              />
              {isValid ? (
                <View style={[styles.validCircle, { backgroundColor: colors.mint }]}>
                  <CheckIcon size={11} color="#052115" />
                </View>
              ) : null}
            </View>

            {isValid ? (
              <View style={styles.validRow}>
                <Badge label="Sunnyvale Apt #402 · 3 Active" tone="mint" leftDot />
              </View>
            ) : null}

            <TactileButton
              label="Join Room"
              variant="secondary"
              rightIcon={<ArrowRightIcon size={18} color={colors.textPrimary} />}
              onPress={() => {
                showToast('Joined Sunnyvale Apt #402!');
                resetTo('HomeDashboard');
              }}
              style={{ marginTop: 14 }}
            />
          </ClayCard>
        </FadeSlideUp>

        {/* Bottom guidance pill */}
        <FadeSlideUp delay={320}>
          <Pressable
            onPress={() => navigate('EmptyStates')}
            style={[
              styles.faqCard,
              { backgroundColor: colors.surfaceCard, borderColor: colors.border },
            ]}>
            <View style={[styles.faqOrb, { backgroundColor: colors.limeSoftBg }]}>
              <Text style={{ fontSize: 16 }}>💡</Text>
            </View>
            <Text style={[typography.body, { color: colors.textSecondary, flex: 1 }]}>
              Living solo or looking for flatmates?{' '}
              <Text style={{ color: colors.mode === 'dark' ? colors.lime : '#3F5500', fontWeight: '700' }}>
                Preview empty states
              </Text>
            </Text>
            <ChevronRightIcon size={16} color={colors.textMuted} />
          </Pressable>
        </FadeSlideUp>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  userChip: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 8,
    paddingVertical: 5,
    paddingLeft: 5,
    paddingRight: 14,
    borderRadius: radius.full,
    borderWidth: 1,
  },
  sepDot: { width: 4, height: 4, borderRadius: 2 },
  cardTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  iconTile: {
    width: 52,
    height: 52,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  recBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: radius.full,
    borderWidth: 1,
  },
  checklist: {
    marginTop: 14,
    borderRadius: 16,
    borderWidth: 1,
    padding: 12,
    gap: 10,
  },
  checkRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  checkCircle: {
    width: 18,
    height: 18,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  miniActions: { flexDirection: 'row', gap: 8 },
  miniPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: radius.full,
    borderWidth: 1,
  },
  codeInputWrap: {
    marginTop: 14,
    height: 54,
    borderRadius: radius.lg,
    borderWidth: 1.5,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  codeInput: {
    flex: 1,
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: 3,
  },
  validCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  validRow: { marginTop: 10 },
  faqCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    borderRadius: radius.xl,
    borderWidth: 1,
  },
  faqOrb: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
