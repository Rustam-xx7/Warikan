import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  FadeSlideUp,
  FlowParticle,
  WiggleView,
} from '../components/animated/MotionPrimitives';
import { ChevronDownIcon, ChevronRightIcon, ZapIcon } from '../components/icons/Icons';
import { Avatar } from '../components/ui/Avatar';
import { Badge } from '../components/ui/Badge';
import { ClayCard } from '../components/ui/ClayCard';
import { ScreenHeader } from '../components/ui/ScreenHeader';
import { pastSettlementsCount } from '../data/mockData';
import { useApp } from '../state/AppContext';
import { useTheme } from '../theme/ThemeContext';
import { radius, spacing, typography } from '../theme/tokens';
import { formatINR } from '../utils/format';

export function SettleUpScreen() {
  const {
    settlements,
    getMember,
    openPaySheet,
    markSettlementPaid,
    setSelectedSettlementId,
    navigate,
    showToast,
  } = useApp();
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();

  const [selectedNode, setSelectedNode] = useState<string | null>(null);
  const [nudgeTrigger, setNudgeTrigger] = useState(0);
  const [algoOpen, setAlgoOpen] = useState(true);

  const activeCount = settlements.filter(s => s.status !== 'settled').length;

  const nodeHint =
    selectedNode === 'you'
      ? 'You pay ₹1,450 directly to Rahul to clear your Wi-Fi & Biryani balance.'
      : selectedNode === 'rahul'
      ? 'Rahul acts as the pivot node: receives ₹1,450 from you, clears cleanly.'
      : selectedNode === 'vikram'
      ? 'Vikram owes ₹3,200 for groceries & housekeeping (awaiting transfer).'
      : 'Tap nodes to inspect clearance path.';

  return (
    <View style={[styles.screen, { backgroundColor: colors.canvas, paddingTop: Math.max(insets.top, 8) }]}>
      <ScreenHeader title="Settle Up" subtitle="WariKan" showBrand showBell />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: spacing.margin,
          paddingTop: 6,
          paddingBottom: Math.max(insets.bottom, 16) + 108,
          gap: 14,
        }}>
        <FadeSlideUp delay={0}>
          <Badge label="OPTIMAL CLEARANCE ROUTE" tone="lime" leftDot />
          <Text style={[typography.h1, { color: colors.textPrimary, marginTop: 8 }]}>
            Smart Settle-Up
          </Text>
          <Text style={[typography.body, { color: colors.textSecondary, marginTop: 4 }]}>
            Optimal debt clearance in {activeCount} simple transfers without awkward maths.
          </Text>
        </FadeSlideUp>

        {/* Transfers Summary Banner */}
        <FadeSlideUp delay={70}>
          <ClayCard padding={14} borderRadius={radius.xl}>
            <View style={styles.summaryRow}>
              <View style={[styles.sparkOrb, { backgroundColor: colors.limeSoftBg }]}>
                <Text style={{ fontSize: 18 }}>✨</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[typography.h3, { color: colors.textPrimary, fontSize: 16 }]}>
                  {activeCount} Transfers Needed
                </Text>
                <Text style={[typography.labelSm, { color: colors.textSecondary }]}>
                  Clears all 5 room balances completely
                </Text>
              </View>
              <Badge label="Save 4 splits" tone="lime" solid />
            </View>
          </ClayCard>
        </FadeSlideUp>

        {/* Interactive Flow Topology */}
        <FadeSlideUp delay={130}>
          <ClayCard variant="hero" padding={18} borderRadius={radius.xxl}>
            <View style={styles.topoHead}>
              <Text style={[typography.labelSm, { color: '#FFFFFF' }]}>⑂  FLOW TOPOLOGY</Text>
              <Badge label="100% Simplified" tone="mint" />
            </View>
            <Text style={[typography.labelSm, { color: colors.textOnHeroSecondary, marginTop: 4 }]}>
              Tap any flatmate node to trace payment vector
            </Text>

            <View style={styles.nodesRow}>
              <Pressable onPress={() => setSelectedNode('you')} style={styles.nodeCol}>
                <Avatar initials="AM" color="#FF7A6C" size={48} ring ringColor={selectedNode === 'you' ? colors.lime : colors.coral} />
                <Text style={[typography.labelSm, { color: '#FFFFFF', marginTop: 6 }]}>You</Text>
                <Badge label="-₹1,450" tone="coral" style={{ marginTop: 4 }} />
              </Pressable>

              <View style={styles.edgeWrap}>
                <Text style={[typography.labelSm, { color: colors.textOnHeroSecondary, marginBottom: 4 }]}>
                  ₹1,450
                </Text>
                <View style={styles.edgeTrack}>
                  <View style={[styles.edgeLine, { backgroundColor: 'rgba(255,255,255,0.22)' }]} />
                  <FlowParticle color={colors.lime} delay={0} />
                </View>
              </View>

              <Pressable onPress={() => setSelectedNode('rahul')} style={styles.nodeCol}>
                <Avatar initials="RS" color="#60A5FA" size={48} ring={selectedNode === 'rahul'} />
                <Text style={[typography.labelSm, { color: '#FFFFFF', marginTop: 6 }]}>Rahul</Text>
                <Badge label="Balanced" tone="neutral" style={{ marginTop: 4 }} />
              </Pressable>

              <View style={styles.edgeWrap}>
                <Text style={[typography.labelSm, { color: colors.lime, marginBottom: 4 }]}>
                  ₹3,200
                </Text>
                <View style={styles.edgeTrack}>
                  <View style={[styles.edgeLine, { backgroundColor: colors.limeBorder }]} />
                  <FlowParticle color={colors.lime} delay={600} />
                </View>
              </View>

              <Pressable onPress={() => setSelectedNode('vikram')} style={styles.nodeCol}>
                <Avatar initials="VR" color="#34D399" size={48} ring ringColor={selectedNode === 'vikram' ? colors.lime : colors.mint} />
                <Text style={[typography.labelSm, { color: '#FFFFFF', marginTop: 6 }]}>Vikram</Text>
                <Badge label="+₹3,200" tone="lime" style={{ marginTop: 4 }} />
              </Pressable>
            </View>

            <View style={[styles.hintBar, { backgroundColor: 'rgba(255,255,255,0.06)' }]}>
              <Text style={[typography.labelSm, { color: colors.textOnHeroSecondary, flex: 1 }]}>
                {nodeHint}
              </Text>
              {selectedNode ? (
                <Pressable onPress={() => setSelectedNode(null)}>
                  <Text style={[typography.labelSm, { color: colors.lime }]}>Reset</Text>
                </Pressable>
              ) : null}
            </View>
          </ClayCard>
        </FadeSlideUp>

        {/* Actionable Settlements */}
        <FadeSlideUp delay={190} style={styles.listHead}>
          <Text style={[typography.h3, { color: colors.textPrimary }]}>Actionable Settlements</Text>
          <Text style={[typography.labelSm, { color: colors.textSecondary }]}>
            {settlements.length} direct paths
          </Text>
        </FadeSlideUp>

        {settlements.map((s, idx) => {
          const from = getMember(s.fromMemberId);
          const to = getMember(s.toMemberId);
          const isYouOwe = s.direction === 'you_owe';
          const isOwed = s.direction === 'owed_to_you';
          const isSettled = s.status === 'settled';

          return (
            <FadeSlideUp key={s.id} delay={220 + idx * 60}>
              <ClayCard padding={16} borderRadius={radius.xxl}>
                <View style={styles.cardTopMeta}>
                  <Text
                    style={[
                      typography.labelSm,
                      {
                        color: isSettled
                          ? colors.mint
                          : isYouOwe
                          ? colors.coral
                          : isOwed
                          ? colors.mode === 'dark'
                            ? colors.lime
                            : '#3F5500'
                          : colors.textSecondary,
                      },
                    ]}>
                    ●  {isYouOwe ? 'YOU OWE FLATMATE' : isOwed ? 'RECEIVABLE FROM FLATMATE' : 'FLATMATE TO FLATMATE'}
                  </Text>
                  <Badge
                    label={
                      s.status === 'settled'
                        ? 'Settled ✓'
                        : s.status === 'verifying'
                        ? 'Verifying'
                        : s.status === 'awaiting'
                        ? 'Awaiting'
                        : 'Pending'
                    }
                    tone={
                      s.status === 'settled'
                        ? 'mint'
                        : s.status === 'verifying'
                        ? 'amber'
                        : isYouOwe
                        ? 'coral'
                        : 'neutral'
                    }
                  />
                </View>

                <View style={styles.settleMid}>
                  <Avatar
                    initials={(isOwed ? from?.initials : to?.initials) || 'WK'}
                    color={(isOwed ? from?.color : to?.color) || '#60A5FA'}
                    size={42}
                  />
                  <View style={{ flex: 1 }}>
                    <Text numberOfLines={1} style={[typography.subtitle, { color: colors.textPrimary, fontSize: 14 }]}>
                      {isYouOwe
                        ? `You → ${to?.name}`
                        : isOwed
                        ? `${from?.name} → You`
                        : `${from?.shortName} → ${to?.shortName}`}
                    </Text>
                    <Text numberOfLines={1} style={[typography.labelSm, { color: colors.textSecondary, marginTop: 2 }]}>
                      For {s.reason}
                    </Text>
                    {s.dueLabel && !isSettled ? (
                      <Text style={[typography.labelSm, { color: colors.coral, marginTop: 2 }]}>
                        {s.dueLabel}
                      </Text>
                    ) : null}
                  </View>
                  <Text
                    style={[
                      typography.currencyMd,
                      {
                        color: isSettled
                          ? colors.mint
                          : isOwed
                          ? colors.mode === 'dark'
                            ? colors.lime
                            : '#3F5500'
                          : colors.textPrimary,
                      },
                    ]}>
                    {formatINR(s.amount)}
                  </Text>
                </View>

                {!isSettled && isYouOwe ? (
                  <View style={styles.actionsPair}>
                    <Pressable
                      onPress={() =>
                        openPaySheet({
                          settlementId: s.id,
                          payeeName: to?.name || 'Rahul Sharma',
                          payeeUpi: to?.upiId || 'rahul.sharma@okaxis',
                          payeeInitials: to?.initials || 'RS',
                          payeeColor: to?.color || '#60A5FA',
                          amount: s.amount,
                          reason: s.reason,
                        })
                      }
                      style={[styles.primaryAction, { backgroundColor: colors.lime }]}>
                      <ZapIcon size={14} color={colors.onLime} />
                      <Text style={[typography.labelMd, { color: colors.onLime }]}>Pay via UPI</Text>
                    </Pressable>
                    <Pressable
                      onPress={() => markSettlementPaid(s.id)}
                      style={[
                        styles.secondaryAction,
                        { backgroundColor: colors.surfaceCardHighest, borderColor: colors.borderStrong },
                      ]}>
                      <Text style={[typography.labelMd, { color: colors.textPrimary }]}>Mark as Paid</Text>
                    </Pressable>
                  </View>
                ) : null}

                {!isSettled && isOwed ? (
                  <View style={styles.actionsPair}>
                    <Pressable
                      onPress={() => {
                        setNudgeTrigger(n => n + 1);
                        showToast(`Gentle nudge sent to ${from?.name}!`);
                      }}
                      style={[
                        styles.secondaryAction,
                        { backgroundColor: colors.surfaceCardHigh, borderColor: colors.borderStrong },
                      ]}>
                      <WiggleView trigger={nudgeTrigger}>
                        <Text style={{ fontSize: 13 }}>🔔</Text>
                      </WiggleView>
                      <Text style={[typography.labelMd, { color: colors.textPrimary }]}>Gentle Nudge</Text>
                    </Pressable>
                    <Pressable
                      onPress={() => {
                        setSelectedSettlementId(s.id);
                        navigate('ConfirmPayment');
                      }}
                      style={[
                        styles.secondaryAction,
                        { backgroundColor: colors.mintBg, borderColor: 'rgba(52,211,153,0.3)' },
                      ]}>
                      <Text style={[typography.labelMd, { color: colors.mint }]}>Mark Received</Text>
                    </Pressable>
                  </View>
                ) : null}

                {s.sentLabel ? (
                  <Text style={[typography.labelSm, { color: colors.mint, marginTop: 10, textAlign: 'right' }]}>
                    {s.sentLabel} ✓
                  </Text>
                ) : null}
              </ClayCard>
            </FadeSlideUp>
          );
        })}

        {/* Settlement Ledger Row */}
        <FadeSlideUp delay={380}>
          <Pressable onPress={() => navigate('SummaryBalances')}>
            <ClayCard padding={14} borderRadius={radius.xl}>
              <View style={styles.summaryRow}>
                <View style={[styles.sparkOrb, { backgroundColor: colors.surfaceCardHigh }]}>
                  <Text style={{ fontSize: 16 }}>↺</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={[typography.labelLg, { color: colors.textPrimary }]}>
                    Settlement Ledger
                  </Text>
                  <Text style={[typography.labelSm, { color: colors.textSecondary }]}>
                    View {pastSettlementsCount} Past Settlements
                  </Text>
                </View>
                <ChevronRightIcon size={16} color={colors.textMuted} />
              </View>
            </ClayCard>
          </Pressable>
        </FadeSlideUp>

        {/* Dijkstra Explainer */}
        <FadeSlideUp delay={420}>
          <Pressable onPress={() => setAlgoOpen(o => !o)}>
            <ClayCard variant="high" padding={14} borderRadius={radius.xl}>
              <View style={styles.summaryRow}>
                <View style={[styles.sparkOrb, { backgroundColor: colors.limeSoftBg }]}>
                  <Text style={{ fontSize: 15 }}>🛡</Text>
                </View>
                <Text style={[typography.labelLg, { color: colors.textPrimary, flex: 1 }]}>
                  Dijkstra Debt Minimization Active
                </Text>
                <ChevronDownIcon size={15} color={colors.textSecondary} />
              </View>
              {algoOpen ? (
                <Text style={[typography.labelSm, { color: colors.textSecondary, marginTop: 8, lineHeight: 17 }]}>
                  WariKan calculates the mathematical minimum flow graph. All 5 roommates can reach ₹0 zero-balance with just these direct transfers.
                </Text>
              ) : null}
            </ClayCard>
          </Pressable>
        </FadeSlideUp>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  summaryRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  sparkOrb: { width: 40, height: 40, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  topoHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  nodesRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: 18,
  },
  nodeCol: { alignItems: 'center', width: 68 },
  edgeWrap: { flex: 1, alignItems: 'center', marginTop: -22 },
  edgeTrack: { width: '100%', height: 12, justifyContent: 'center', alignItems: 'center', overflow: 'hidden' },
  edgeLine: { width: '88%', height: 2, borderRadius: 1 },
  hintBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 12,
  },
  listHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 4 },
  cardTopMeta: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  settleMid: { flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 12 },
  actionsPair: { flexDirection: 'row', gap: 10, marginTop: 14 },
  primaryAction: {
    flex: 1,
    height: 44,
    borderRadius: radius.full,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  secondaryAction: {
    flex: 1,
    height: 44,
    borderRadius: radius.full,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
});
