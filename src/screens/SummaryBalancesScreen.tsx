import React, { useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CountUpCurrency, FadeSlideUp, PulseDot } from '../components/animated/MotionPrimitives';
import { CheckIcon, ChevronDownIcon } from '../components/icons/Icons';
import { Avatar } from '../components/ui/Avatar';
import { Badge } from '../components/ui/Badge';
import { ClayCard } from '../components/ui/ClayCard';
import { ScreenHeader } from '../components/ui/ScreenHeader';
import { TactileButton } from '../components/ui/TactileButton';
import { billingCycles, memberMonthlyBreakdown, totalPoolOctober } from '../data/mockData';
import { useApp } from '../state/AppContext';
import { useTheme } from '../theme/ThemeContext';
import { radius, spacing, typography } from '../theme/tokens';
import { formatINR, formatSignedINR } from '../utils/format';

export function SummaryBalancesScreen() {
  const {
    rooms,
    activeRoom,
    selectRoom,
    activeCycle,
    selectCycle,
    getMember,
    showToast,
  } = useApp();
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();

  const [roomModalOpen, setRoomModalOpen] = useState(false);
  const [cycleModalOpen, setCycleModalOpen] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>('m1');
  const [fairnessOpen, setFairnessOpen] = useState(false);

  return (
    <View style={[styles.screen, { backgroundColor: colors.canvas, paddingTop: Math.max(insets.top, 8) }]}>
      <ScreenHeader title="Summary & Balances" subtitle="WariKan" showBack showBell />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: spacing.margin,
          paddingTop: 6,
          paddingBottom: Math.max(insets.bottom, 16) + 108,
          gap: 14,
        }}>
        {/* Room & Cycle Dropdowns */}
        <FadeSlideUp delay={0} style={styles.filterRow}>
          <Pressable
            onPress={() => setRoomModalOpen(true)}
            style={[
              styles.dropPill,
              { backgroundColor: colors.surfaceCard, borderColor: colors.borderStrong, flex: 1 },
            ]}>
            <PulseDot size={6} color={colors.lime} />
            <Text numberOfLines={1} style={[typography.labelMd, { color: colors.textPrimary, flex: 1 }]}>
              {activeRoom.name}
            </Text>
            <ChevronDownIcon size={13} color={colors.textSecondary} />
          </Pressable>

          <Pressable
            onPress={() => setCycleModalOpen(true)}
            style={[
              styles.dropPill,
              { backgroundColor: colors.surfaceCard, borderColor: colors.borderStrong },
            ]}>
            <Text style={[typography.labelSm, { color: colors.mode === 'dark' ? colors.lime : '#3F5500' }]}>
              📅 {activeCycle.short}
            </Text>
            <ChevronDownIcon size={13} color={colors.textSecondary} />
          </Pressable>
        </FadeSlideUp>

        {/* Shared Pool Hero */}
        <FadeSlideUp delay={70}>
          <ClayCard variant="hero" padding={20} borderRadius={radius.xxl}>
            <View style={styles.heroHead}>
              <Text style={[typography.labelSm, { color: colors.textOnHeroSecondary }]}>
                SHARED LEDGER • {activeCycle.label.split(' ')[0]}
              </Text>
              <Badge label="4 Flatmates" tone="lime" />
            </View>

            <View style={styles.poolRow}>
              <CountUpCurrency
                value={totalPoolOctober}
                style={[typography.currencyLg, { color: '#FFFFFF', fontSize: 36 }]}
              />
              <Text style={[typography.body, { color: colors.textOnHeroSecondary }]}>total pool</Text>
            </View>
            <Text style={[typography.labelSm, { color: colors.textOnHeroSecondary }]}>
              Split proportionally among 4 residents
            </Text>

            <View style={styles.propBar}>
              <View style={[styles.propSeg, { flex: 44.5, backgroundColor: colors.lime }]} />
              <View style={[styles.propSeg, { flex: 14.1, backgroundColor: '#CBD5E1' }]} />
              <View style={[styles.propSeg, { flex: 20.6, backgroundColor: colors.coral }]} />
              <View style={[styles.propSeg, { flex: 20.8, backgroundColor: '#526056' }]} />
            </View>

            <View style={styles.legendGrid}>
              {memberMonthlyBreakdown.map((item, idx) => {
                const m = getMember(item.memberId);
                const dotColor = [colors.lime, '#CBD5E1', colors.coral, '#526056'][idx];
                return (
                  <View key={item.memberId} style={styles.legendItem}>
                    <View style={[styles.legendDot, { backgroundColor: dotColor }]} />
                    <Text style={[typography.labelSm, { color: '#FFFFFF', flex: 1 }]}>
                      {m?.isCurrentUser ? 'Alex (You)' : m?.shortName.split(' ')[0]}
                    </Text>
                    <Text
                      style={[
                        typography.labelSm,
                        { color: idx === 0 ? colors.lime : idx === 2 ? colors.coral : colors.textOnHeroSecondary },
                      ]}>
                      {item.percent}%
                    </Text>
                  </View>
                );
              })}
            </View>
          </ClayCard>
        </FadeSlideUp>

        {/* Fairness Index Accordion */}
        <FadeSlideUp delay={130}>
          <Pressable onPress={() => setFairnessOpen(o => !o)}>
            <ClayCard padding={14} borderRadius={radius.xl}>
              <View style={styles.fairRow}>
                <View style={[styles.fairOrb, { backgroundColor: colors.mintBg }]}>
                  <Text style={{ fontSize: 16 }}>⚖</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <View style={styles.fairHead}>
                    <Text style={[typography.labelLg, { color: colors.textPrimary }]}>
                      Fairness Index: 98%
                    </Text>
                    <Badge label="BALANCED" tone="mint" />
                  </View>
                  <Text style={[typography.labelSm, { color: colors.textSecondary, marginTop: 2 }]}>
                    Rent & utilities auto-reconcile on Nov 1
                  </Text>
                </View>
                <ChevronDownIcon size={15} color={colors.textSecondary} />
              </View>
              {fairnessOpen ? (
                <Text style={[typography.labelSm, { color: colors.textSecondary, marginTop: 10, lineHeight: 17 }]}>
                  Based on equal monthly cycle contributions across 4 residents. No overdue bills older than 7 days.
                </Text>
              ) : null}
            </ClayCard>
          </Pressable>
        </FadeSlideUp>

        {/* Breakdown Header */}
        <FadeSlideUp delay={180} style={styles.sectionHead}>
          <Text style={[typography.h3, { color: colors.textPrimary }]}>Spending Breakdown</Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            <Badge label="4 Members" tone="neutral" />
            <Pressable onPress={() => showToast('Exported audit report PDF!')}>
              <Text style={[typography.labelSm, { color: colors.mode === 'dark' ? colors.lime : '#3F5500' }]}>
                AUDIT →
              </Text>
            </Pressable>
          </View>
        </FadeSlideUp>

        {/* Expandable Member Cards */}
        {memberMonthlyBreakdown.map((item, idx) => {
          const m = getMember(item.memberId);
          if (!m) return null;
          const isPositive = item.net >= 0;
          const expanded = expandedId === item.memberId;

          return (
            <FadeSlideUp key={item.memberId} delay={220 + idx * 55}>
              <Pressable onPress={() => setExpandedId(expanded ? null : item.memberId)}>
                <ClayCard padding={16} borderRadius={radius.xxl} active={expanded}>
                  <View style={styles.memberTop}>
                    <Avatar initials={m.initials} color={m.color} size={44} ring={isPositive} />
                    <View style={{ flex: 1 }}>
                      <Text style={[typography.subtitle, { color: colors.textPrimary, fontSize: 15 }]}>
                        {m.name} {m.isCurrentUser ? '(You)' : ''}
                      </Text>
                      <Text style={[typography.labelSm, { color: colors.textSecondary }]}>
                        Fair Share: {formatINR(item.share)}
                      </Text>
                    </View>
                    <View style={{ alignItems: 'flex-end', gap: 4 }}>
                      <Badge
                        label={`${isPositive ? '↓' : '↑'} ${formatSignedINR(item.net)}`}
                        tone={isPositive ? 'lime' : 'coral'}
                      />
                      <Text
                        style={[
                          typography.labelSm,
                          { color: isPositive ? colors.mint : colors.coral },
                        ]}>
                        {isPositive ? 'Gets back' : 'Owes room'}
                      </Text>
                    </View>
                  </View>

                  <View
                    style={[
                      styles.statsPair,
                      { borderTopColor: colors.border, borderBottomColor: colors.border },
                    ]}>
                    <View style={{ flex: 1 }}>
                      <Text style={[typography.labelSm, { color: colors.textMuted }]}>TOTAL PAID</Text>
                      <Text style={[typography.currencyMd, { color: colors.textPrimary, marginTop: 2 }]}>
                        {formatINR(item.paid)}
                      </Text>
                    </View>
                    <View style={[styles.vDiv, { backgroundColor: colors.borderStrong }]} />
                    <View style={{ flex: 1, alignItems: 'flex-end' }}>
                      <Text style={[typography.labelSm, { color: colors.textMuted }]}>
                        CALCULATED SHARE
                      </Text>
                      <Text style={[typography.currencyMd, { color: colors.textSecondary, marginTop: 2 }]}>
                        {formatINR(item.share)}
                      </Text>
                    </View>
                  </View>

                  {expanded ? (
                    <View style={{ marginTop: 12, gap: 8 }}>
                      {item.items.map(line => (
                        <View key={line.title} style={styles.lineItem}>
                          <Text style={[typography.labelMd, { color: colors.textSecondary }]}>
                            {line.title}
                          </Text>
                          <Text style={[typography.labelMd, { color: colors.textPrimary }]}>
                            {formatINR(line.amount)}
                          </Text>
                        </View>
                      ))}
                      <Text
                        style={[
                          typography.labelSm,
                          {
                            color: isPositive ? colors.mint : colors.coral,
                            marginTop: 4,
                          },
                        ]}>
                        {isPositive ? '✓ ' : '⏱ '}
                        {item.statusNote}
                      </Text>
                    </View>
                  ) : null}
                </ClayCard>
              </Pressable>
            </FadeSlideUp>
          );
        })}

        <FadeSlideUp delay={440} style={{ marginTop: 4 }}>
          <TactileButton
            label="Request October Settlements  ↻"
            pulse
            onPress={() => showToast('Sent UPI settlement requests to Rahul, Priya & Vikram!')}
          />
          <Text style={[typography.labelSm, { color: colors.textMuted, textAlign: 'center', marginTop: 8 }]}>
            Pings Rahul, Priya & Vikram via UPI deep-link
          </Text>
        </FadeSlideUp>
      </ScrollView>

      {/* Switch Room Modal */}
      <Modal visible={roomModalOpen} transparent animationType="fade" onRequestClose={() => setRoomModalOpen(false)}>
        <Pressable style={[styles.overlay, { backgroundColor: colors.overlay }]} onPress={() => setRoomModalOpen(false)}>
          <View style={[styles.sheetCard, { backgroundColor: colors.surfaceHero, borderColor: colors.borderStrong }]}>
            <Text style={[typography.labelSm, { color: colors.textOnHeroSecondary, marginBottom: 10 }]}>
              SWITCH PROPERTY LEDGER
            </Text>
            {rooms.map(r => (
              <Pressable
                key={r.id}
                onPress={() => {
                  selectRoom(r.id);
                  setRoomModalOpen(false);
                }}
                style={[
                  styles.optionRow,
                  {
                    backgroundColor: r.id === activeRoom.id ? 'rgba(190,242,38,0.14)' : 'transparent',
                    borderColor: r.id === activeRoom.id ? colors.limeBorder : 'transparent',
                  },
                ]}>
                <Text style={[typography.labelLg, { color: r.id === activeRoom.id ? colors.lime : '#FFFFFF', flex: 1 }]}>
                  🏢  {r.name}
                </Text>
                {r.archived ? (
                  <Badge label="Archived" tone="neutral" />
                ) : r.id === activeRoom.id ? (
                  <CheckIcon size={14} color={colors.lime} />
                ) : null}
              </Pressable>
            ))}
          </View>
        </Pressable>
      </Modal>

      {/* Switch Cycle Modal */}
      <Modal visible={cycleModalOpen} transparent animationType="fade" onRequestClose={() => setCycleModalOpen(false)}>
        <Pressable style={[styles.overlay, { backgroundColor: colors.overlay }]} onPress={() => setCycleModalOpen(false)}>
          <View style={[styles.sheetCard, { backgroundColor: colors.surfaceHero, borderColor: colors.borderStrong }]}>
            <Text style={[typography.labelSm, { color: colors.textOnHeroSecondary, marginBottom: 10 }]}>
              SELECT BILLING CYCLE
            </Text>
            {billingCycles.map(c => (
              <Pressable
                key={c.id}
                onPress={() => {
                  selectCycle(c.id);
                  setCycleModalOpen(false);
                }}
                style={[
                  styles.optionRow,
                  {
                    backgroundColor: c.id === activeCycle.id ? 'rgba(190,242,38,0.14)' : 'transparent',
                    borderColor: c.id === activeCycle.id ? colors.limeBorder : 'transparent',
                  },
                ]}>
                <Text style={[typography.labelLg, { color: c.id === activeCycle.id ? colors.lime : '#FFFFFF', flex: 1 }]}>
                  {c.label}
                </Text>
                <Badge label={c.status} tone={c.status === 'Active' ? 'lime' : 'mint'} />
              </Pressable>
            ))}
          </View>
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  filterRow: { flexDirection: 'row', gap: 10 },
  dropPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 14,
    paddingVertical: 11,
    borderRadius: radius.full,
    borderWidth: 1,
  },
  heroHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  poolRow: { flexDirection: 'row', alignItems: 'baseline', gap: 10, marginTop: 12 },
  propBar: { flexDirection: 'row', height: 8, borderRadius: 6, overflow: 'hidden', gap: 3, marginTop: 16 },
  propSeg: { height: '100%', borderRadius: 6 },
  legendGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 14 },
  legendItem: {
    width: '47%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(255,255,255,0.05)',
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 10,
  },
  legendDot: { width: 8, height: 8, borderRadius: 4 },
  fairRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  fairOrb: { width: 38, height: 38, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  fairHead: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  sectionHead: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
  },
  memberTop: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  statsPair: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 14,
    paddingTop: 12,
    borderTopWidth: 1,
  },
  vDiv: { width: 1, height: 36, marginHorizontal: 14 },
  lineItem: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 2 },
  overlay: { flex: 1, justifyContent: 'center', padding: 24 },
  sheetCard: { borderRadius: 24, borderWidth: 1, padding: 16, gap: 6 },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 13,
    borderRadius: 14,
    borderWidth: 1,
  },
});
