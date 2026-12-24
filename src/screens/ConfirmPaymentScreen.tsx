import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  ConfettiBurst,
  FadeSlideUp,
  PulseDot,
  RadarRing,
} from '../components/animated/MotionPrimitives';
import { CategoryIconGlyph, CheckIcon, CloseIcon } from '../components/icons/Icons';
import { Avatar } from '../components/ui/Avatar';
import { Badge } from '../components/ui/Badge';
import { ClayCard } from '../components/ui/ClayCard';
import { ScreenHeader } from '../components/ui/ScreenHeader';
import { TactileButton } from '../components/ui/TactileButton';
import { useApp } from '../state/AppContext';
import { useTheme } from '../theme/ThemeContext';
import { radius, spacing, typography } from '../theme/tokens';
import { formatINR } from '../utils/format';

export function ConfirmPaymentScreen() {
  const {
    settlements,
    selectedSettlementId,
    getMember,
    confirmSettlementReceived,
    markSettlementNotReceived,
    goBack,
    showToast,
  } = useApp();
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const [burst, setBurst] = useState(false);

  const settlement =
    settlements.find(s => s.id === selectedSettlementId) ||
    settlements.find(s => s.direction === 'owed_to_you') ||
    settlements[0];

  const payer = getMember(settlement.fromMemberId);

  const handleConfirm = () => {
    setBurst(true);
    confirmSettlementReceived(settlement.id);
    setTimeout(() => {
      setBurst(false);
      goBack();
    }, 850);
  };

  return (
    <View style={[styles.screen, { backgroundColor: colors.canvas, paddingTop: Math.max(insets.top, 8) }]}>
      <ScreenHeader title="Confirm Payment" showBack />

      <ConfettiBurst active={burst} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: spacing.margin,
          paddingTop: 6,
          paddingBottom: Math.max(insets.bottom, 20) + 28,
          gap: 16,
        }}>
        <FadeSlideUp delay={0} style={styles.kickerRow}>
          <View style={styles.kickerLeft}>
            <PulseDot size={6} color={colors.lime} />
            <Text style={[typography.labelSm, { color: colors.mode === 'dark' ? colors.lime : '#3F5500' }]}>
              ACTION REQUIRED
            </Text>
          </View>
          <Text style={[typography.labelSm, { color: colors.textSecondary }]}>Awaiting Your Tap</Text>
        </FadeSlideUp>

        {/* Hero Confirmation Card */}
        <FadeSlideUp delay={80}>
          <ClayCard variant="hero" padding={22} borderRadius={radius.xxl} style={{ alignItems: 'center' }}>
            <RadarRing size={96} color={colors.lime}>
              <Avatar
                initials={payer?.initials || 'VR'}
                color={payer?.color || '#34D399'}
                size={72}
                ring
                badge={
                  <View style={[styles.bellBadge, { backgroundColor: colors.lime }]}>
                    <Text style={{ fontSize: 12 }}>🔔</Text>
                  </View>
                }
              />
            </RadarRing>

            <Text style={[typography.body, { color: colors.textOnHeroSecondary, marginTop: 12 }]}>
              {payer?.name || 'Vikram Rao'}
            </Text>
            <Text style={[typography.h1, styles.center, { color: '#FFFFFF', marginTop: 4 }]}>
              Marked{' '}
              <Text style={{ color: colors.lime }}>{formatINR(settlement.amount)}</Text> as paid
            </Text>

            <View style={styles.timePill}>
              <Text style={[typography.labelSm, { color: colors.textOnHeroSecondary }]}>
                🕒  Today, 2:45 PM via Google Pay
              </Text>
            </View>

            <Pressable
              onPress={() => showToast('Copied UPI Ref number!')}
              style={styles.refRow}>
              <Text style={[typography.labelSm, { color: colors.textOnHeroSecondary }]}>UPI REF:</Text>
              <View style={styles.refPill}>
                <Text style={[typography.labelSm, { color: '#FFFFFF', letterSpacing: 1 }]}>
                  {settlement.upiRef || '429810293812'}
                </Text>
              </View>
            </Pressable>

            {/* Covered Bills */}
            <View style={styles.coveredBox}>
              <View style={styles.coveredHead}>
                <Text style={[typography.labelSm, { color: colors.textOnHeroSecondary }]}>
                  SETTLEMENT COVERS {settlement.coveredBills.length} BILLS
                </Text>
                <Badge label="Full Clearance" tone="mint" />
              </View>
              {settlement.coveredBills.map(bill => (
                <View key={bill.title} style={styles.billRow}>
                  <View style={[styles.billOrb, { backgroundColor: colors.limeSoftBg }]}>
                    <CategoryIconGlyph category={bill.category} size={16} color={colors.lime} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={[typography.labelLg, { color: '#FFFFFF' }]}>{bill.title}</Text>
                    <Text style={[typography.labelSm, { color: colors.textOnHeroSecondary }]}>
                      {bill.subtitle}
                    </Text>
                  </View>
                  <Text style={[typography.labelLg, { color: '#FFFFFF' }]}>
                    {formatINR(bill.amount)}
                  </Text>
                </View>
              ))}
            </View>
          </ClayCard>
        </FadeSlideUp>

        {/* Target Account Check */}
        <FadeSlideUp delay={160}>
          <ClayCard padding={16} borderRadius={radius.xl}>
            <View style={styles.bankRow}>
              <View style={[styles.bankOrb, { backgroundColor: colors.limeSoftBg }]}>
                <Text style={{ fontSize: 18 }}>🏦</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[typography.labelLg, { color: colors.textPrimary }]}>
                  Target Account Check  •
                </Text>
                <Text style={[typography.body, { color: colors.textSecondary, marginTop: 4, lineHeight: 20 }]}>
                  Check your <Text style={{ color: colors.textPrimary, fontWeight: '700' }}>HDFC Bank (**4019)</Text> or linked UPI app for the incoming credit of{' '}
                  <Text style={{ color: colors.mode === 'dark' ? colors.lime : '#3F5500', fontWeight: '700' }}>
                    {formatINR(settlement.amount)}
                  </Text>.
                </Text>
              </View>
            </View>
          </ClayCard>
        </FadeSlideUp>

        {/* CTAs */}
        <FadeSlideUp delay={240} style={{ gap: 12 }}>
          <TactileButton
            label={`Confirm Received (${formatINR(settlement.amount)})`}
            pulse
            leftIcon={<CheckIcon size={15} color={colors.onLime} />}
            onPress={handleConfirm}
          />
          <TactileButton
            label="Not Received Yet"
            variant="danger"
            leftIcon={<CloseIcon size={14} color={colors.coral} />}
            onPress={() => {
              markSettlementNotReceived(settlement.id);
              goBack();
            }}
          />
          <Text style={[typography.labelSm, styles.center, { color: colors.textMuted, lineHeight: 18, paddingHorizontal: 8 }]}>
            Confirming will immediately zero out {payer?.shortName.split(' ')[0] || 'flatmate'}'s pending balance and refresh room analytics.
          </Text>
        </FadeSlideUp>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  center: { textAlign: 'center' },
  kickerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  kickerLeft: { flexDirection: 'row', alignItems: 'center', gap: 7 },
  bellBadge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  timePill: {
    marginTop: 12,
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: radius.full,
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  refRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 12 },
  refPill: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: radius.full,
    backgroundColor: 'rgba(0,0,0,0.38)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
  },
  coveredBox: {
    width: '100%',
    marginTop: 18,
    padding: 14,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.28)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    gap: 12,
  },
  coveredHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  billRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  billOrb: { width: 34, height: 34, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  bankRow: { flexDirection: 'row', gap: 12, alignItems: 'flex-start' },
  bankOrb: { width: 42, height: 42, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
});
