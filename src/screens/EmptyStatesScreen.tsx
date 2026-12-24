import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AmbientFloat, FadeSlideUp } from '../components/animated/MotionPrimitives';
import { PlusIcon } from '../components/icons/Icons';
import { AvatarStack } from '../components/ui/Avatar';
import { Badge } from '../components/ui/Badge';
import { ClayCard } from '../components/ui/ClayCard';
import { ScreenHeader } from '../components/ui/ScreenHeader';
import { TactileButton } from '../components/ui/TactileButton';
import { useApp } from '../state/AppContext';
import { useTheme } from '../theme/ThemeContext';
import { radius, spacing, typography } from '../theme/tokens';

type EmptyTab = 'both' | 'settled' | 'fresh';

export function EmptyStatesScreen() {
  const { activeRoom, members, navigate, showToast } = useApp();
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const [tab, setTab] = useState<EmptyTab>('both');

  return (
    <View style={[styles.screen, { backgroundColor: colors.canvas, paddingTop: Math.max(insets.top, 8) }]}>
      <ScreenHeader title="Empty States" showBack />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: spacing.margin,
          paddingTop: 6,
          paddingBottom: Math.max(insets.bottom, 20) + 32,
          gap: 16,
        }}>
        {/* Segmented tabs */}
        <FadeSlideUp delay={0}>
          <View
            style={[
              styles.segment,
              { backgroundColor: colors.surfaceCard, borderColor: colors.border },
            ]}>
            {[
              { id: 'both' as const, label: 'Compare Both' },
              { id: 'settled' as const, label: 'Settled Up' },
              { id: 'fresh' as const, label: 'Fresh Start' },
            ].map(item => {
              const active = tab === item.id;
              return (
                <Pressable
                  key={item.id}
                  onPress={() => setTab(item.id)}
                  style={[
                    styles.segBtn,
                    {
                      backgroundColor: active ? colors.surfaceCardHighest : 'transparent',
                      borderColor: active ? colors.borderActive : 'transparent',
                    },
                  ]}>
                  <Text
                    style={[
                      typography.labelSm,
                      { color: active ? colors.textPrimary : colors.textSecondary },
                    ]}>
                    {item.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </FadeSlideUp>

        {/* Settled Up Card */}
        {tab === 'both' || tab === 'settled' ? (
          <FadeSlideUp delay={80}>
            <ClayCard padding={22} borderRadius={radius.xxl} style={{ alignItems: 'center' }}>
              <Badge label={`${activeRoom.name} • Current Ledger`} tone="lime" leftDot />

              <AmbientFloat amplitude={7} duration={2600} style={{ marginVertical: 20 }}>
                <View style={[styles.illusOrb, { backgroundColor: colors.limeSoftBg, borderColor: colors.limeBorder }]}>
                  <Text style={{ fontSize: 52 }}>☕</Text>
                  <View style={[styles.zeroBadge, { backgroundColor: colors.lime }]}>
                    <Text style={[typography.labelSm, { color: colors.onLime }]}>✓ ₹0.00</Text>
                  </View>
                </View>
              </AmbientFloat>

              <Text style={[typography.h1, styles.center, { color: colors.textPrimary }]}>
                Zero Awkward Debt!
              </Text>
              <Text style={[typography.body, styles.center, { color: colors.textSecondary, marginTop: 8, paddingHorizontal: 10 }]}>
                No pending balances in {activeRoom.name}. Everyone is fully squared away.
              </Text>

              <View
                style={[
                  styles.clearPill,
                  { backgroundColor: colors.surfaceCardHigh, borderColor: colors.border },
                ]}>
                <AvatarStack members={members} max={3} size={24} />
                <Text style={[typography.labelSm, { color: colors.textSecondary }]}>
                  {members.length} flatmates all clear
                </Text>
              </View>

              <TactileButton
                label="Add New Expense"
                pulse
                leftIcon={<PlusIcon size={16} color={colors.onLime} />}
                onPress={() => navigate('AddExpense')}
                style={{ marginTop: 18 }}
              />
            </ClayCard>
          </FadeSlideUp>
        ) : null}

        {/* Fresh Start Card */}
        {tab === 'both' || tab === 'fresh' ? (
          <FadeSlideUp delay={150}>
            <ClayCard padding={22} borderRadius={radius.xxl} style={{ alignItems: 'center' }}>
              <Badge label="📅 New Billing Cycle • October" tone="neutral" />

              <AmbientFloat amplitude={6} duration={3000} delay={200} style={{ marginVertical: 20 }}>
                <View style={[styles.illusOrb, { backgroundColor: colors.surfaceCardHigh, borderColor: colors.borderStrong }]}>
                  <Text style={{ fontSize: 50 }}>🧾</Text>
                  <View style={[styles.zeroBadge, { backgroundColor: colors.surfaceHero }]}>
                    <Text style={[typography.labelSm, { color: colors.lime }]}>● Ready</Text>
                  </View>
                </View>
              </AmbientFloat>

              <Text style={[typography.h1, styles.center, { color: colors.textPrimary }]}>
                Fresh Sheet, Clean Start
              </Text>
              <Text style={[typography.body, styles.center, { color: colors.textSecondary, marginTop: 8, paddingHorizontal: 10 }]}>
                Bills logged here will automatically divide between flatmates without messy calculations.
              </Text>

              <View style={styles.featureRow}>
                <View style={[styles.miniCard, { backgroundColor: colors.surfaceCardHigh, borderColor: colors.border }]}>
                  <Text style={{ fontSize: 16 }}>📋</Text>
                  <View>
                    <Text style={[typography.labelMd, { color: colors.textPrimary }]}>Auto Splits</Text>
                    <Text style={[typography.labelSm, { color: colors.textMuted }]}>Equal or custom</Text>
                  </View>
                </View>
                <View style={[styles.miniCard, { backgroundColor: colors.surfaceCardHigh, borderColor: colors.border }]}>
                  <Text style={{ fontSize: 16 }}>📷</Text>
                  <View>
                    <Text style={[typography.labelMd, { color: colors.textPrimary }]}>OCR Read</Text>
                    <Text style={[typography.labelSm, { color: colors.textMuted }]}>Snap & detect</Text>
                  </View>
                </View>
              </View>

              <TactileButton
                label="📷  Scan First Receipt"
                variant="secondary"
                onPress={() => showToast('Camera OCR connects with backend later')}
                style={{ marginTop: 18 }}
              />
            </ClayCard>
          </FadeSlideUp>
        ) : null}

        {/* Pro tip */}
        <FadeSlideUp delay={220}>
          <ClayCard variant="high" padding={14} borderRadius={radius.xl}>
            <View style={styles.tipRow}>
              <View style={[styles.tipOrb, { backgroundColor: colors.limeSoftBg }]}>
                <Text style={{ fontSize: 16 }}>💡</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[typography.labelLg, { color: colors.textPrimary }]}>Pro tip for roommates</Text>
                <Text style={[typography.labelSm, { color: colors.textSecondary, marginTop: 2, lineHeight: 16 }]}>
                  Snap grocery receipts as soon as you unload bags to avoid month-end reconciliation headaches.
                </Text>
              </View>
            </View>
          </ClayCard>
        </FadeSlideUp>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  center: { textAlign: 'center' },
  segment: {
    flexDirection: 'row',
    padding: 5,
    borderRadius: radius.full,
    borderWidth: 1,
  },
  segBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: radius.full,
    borderWidth: 1,
    alignItems: 'center',
  },
  illusOrb: {
    width: 112,
    height: 112,
    borderRadius: 56,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  zeroBadge: {
    position: 'absolute',
    bottom: -4,
    right: -10,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radius.full,
  },
  clearPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: radius.full,
    borderWidth: 1,
    marginTop: 14,
  },
  featureRow: { flexDirection: 'row', gap: 10, marginTop: 16, width: '100%' },
  miniCard: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: 12,
    borderRadius: 16,
    borderWidth: 1,
  },
  tipRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  tipOrb: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
});
