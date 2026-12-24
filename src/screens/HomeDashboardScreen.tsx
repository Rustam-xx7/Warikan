import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CountUpCurrency, FadeSlideUp, PulseDot } from '../components/animated/MotionPrimitives';
import {
  CategoryIconGlyph,
  ChartBarsIcon,
  ChevronDownIcon,
  ZapIcon,
} from '../components/icons/Icons';
import { AvatarStack } from '../components/ui/Avatar';
import { Badge } from '../components/ui/Badge';
import { ClayCard } from '../components/ui/ClayCard';
import { ScreenHeader } from '../components/ui/ScreenHeader';
import { useApp } from '../state/AppContext';
import { useTheme } from '../theme/ThemeContext';
import { totalPoolOctober } from '../data/mockData';
import { radius, spacing, typography } from '../theme/tokens';
import { formatINR } from '../utils/format';

export function HomeDashboardScreen() {
  const {
    activeRoom,
    members,
    expenses,
    settlements,
    navigate,
    resetTo,
    setSelectedExpenseId,
    getMember,
    showToast,
  } = useApp();
  const { colors, shadows } = useTheme();
  const insets = useSafeAreaInsets();

  const youOwe = settlements
    .filter(s => s.direction === 'you_owe' && s.status !== 'settled')
    .reduce((acc, s) => acc + s.amount, 0);
  const youReceive = settlements
    .filter(s => s.direction === 'owed_to_you' && s.status !== 'settled')
    .reduce((acc, s) => acc + s.amount, 0);

  const recent = expenses.slice(0, 4);

  return (
    <View style={[styles.screen, { backgroundColor: colors.canvas, paddingTop: Math.max(insets.top, 8) }]}>
      <ScreenHeader title="Home" showBrand showBell />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: spacing.margin,
          paddingTop: 6,
          paddingBottom: Math.max(insets.bottom, 16) + 108,
          gap: 16,
        }}>
        {/* Room Selector + Avatar Stack */}
        <FadeSlideUp delay={0} style={styles.roomRow}>
          <Pressable
            onPress={() => navigate('SummaryBalances')}
            style={[
              styles.roomPill,
              shadows.card,
              { backgroundColor: colors.surfaceCard, borderColor: colors.border },
            ]}>
            <PulseDot size={7} color={colors.lime} />
            <Text numberOfLines={1} style={[typography.labelLg, { color: colors.textPrimary, maxWidth: 165 }]}>
              {activeRoom.name}
            </Text>
            <ChevronDownIcon size={14} color={colors.textSecondary} />
          </Pressable>
          <Pressable onPress={() => navigate('RoomCreatedInvite')}>
            <AvatarStack members={members} max={3} size={30} />
          </Pressable>
        </FadeSlideUp>

        {/* Hero Spending Pod */}
        <FadeSlideUp delay={70}>
          <ClayCard variant="hero" padding={20} borderRadius={radius.xxl}>
            <View style={styles.heroHead}>
              <View style={styles.heroTitleRow}>
                <View style={[styles.walletOrb, { backgroundColor: 'rgba(190,242,38,0.16)' }]}>
                  <Text style={{ fontSize: 14 }}>👛</Text>
                </View>
                <Text style={[typography.labelSm, { color: colors.textOnHeroSecondary }]}>
                  TOTAL ROOM{'\n'}SPENDING
                </Text>
              </View>
              <Badge label="↗ +12% vs last mo" tone="lime" />
            </View>

            <View style={styles.heroAmountRow}>
              <CountUpCurrency
                value={totalPoolOctober}
                style={[typography.currencyLg, { color: colors.textOnHero, fontSize: 38 }]}
              />
              <Text style={[typography.body, { color: colors.textOnHeroSecondary, marginBottom: 6 }]}>
                for October
              </Text>
            </View>

            {/* Segmented Spend Progress Bar */}
            <View style={styles.barTrack}>
              <View style={[styles.barSeg, { flex: 52, backgroundColor: colors.lime }]} />
              <View style={[styles.barSeg, { flex: 16, backgroundColor: 'rgba(255,255,255,0.22)' }]} />
              <View style={[styles.barSeg, { flex: 18, backgroundColor: colors.coral }]} />
              <View style={[styles.barSeg, { flex: 14, backgroundColor: colors.mint }]} />
            </View>
            <View style={styles.barLegend}>
              <Text style={[typography.labelSm, { color: colors.textOnHeroSecondary }]}>
                Groceries & Utilities 68%
              </Text>
              <Text style={[typography.labelSm, { color: colors.textOnHeroSecondary }]}>
                Housekeeping 32%
              </Text>
            </View>
          </ClayCard>
        </FadeSlideUp>

        {/* Dual Insight Split Cards */}
        <FadeSlideUp delay={140} style={styles.dualRow}>
          <Pressable
            onPress={() => resetTo('SettleUp')}
            style={({ pressed }) => [{ flex: 1, transform: [{ scale: pressed ? 0.97 : 1 }] }]}>
            <ClayCard
              padding={16}
              borderRadius={radius.xl}
              style={colors.mode === 'dark' ? { borderColor: colors.coralBorder } : undefined}>
              <View style={styles.insightHead}>
                <Text style={[typography.labelMd, { color: colors.textSecondary }]}>You Owe</Text>
                <View style={[styles.arrowOrb, { backgroundColor: colors.coralBg }]}>
                  <Text style={{ color: colors.coral, fontSize: 12, fontWeight: '800' }}>↗</Text>
                </View>
              </View>
              <Text style={[typography.currencyMd, { color: colors.coral, marginTop: 8 }]}>
                {formatINR(youOwe || 0)}
              </Text>
              <Text style={[typography.labelSm, { color: colors.textMuted, marginTop: 4 }]}>
                to Rahul & Priya
              </Text>
            </ClayCard>
          </Pressable>

          <Pressable
            onPress={() => resetTo('SettleUp')}
            style={({ pressed }) => [{ flex: 1, transform: [{ scale: pressed ? 0.97 : 1 }] }]}>
            <ClayCard
              padding={16}
              borderRadius={radius.xl}
              style={colors.mode === 'dark' ? { borderColor: colors.limeBorder } : undefined}>
              <View style={styles.insightHead}>
                <Text style={[typography.labelMd, { color: colors.textSecondary }]}>You'll Receive</Text>
                <View style={[styles.arrowOrb, { backgroundColor: colors.limeSoftBg }]}>
                  <Text style={{ color: colors.mode === 'dark' ? colors.lime : '#3F5500', fontSize: 12, fontWeight: '800' }}>
                    ↙
                  </Text>
                </View>
              </View>
              <Text style={[typography.currencyMd, { color: colors.mode === 'dark' ? colors.lime : '#3F5500', marginTop: 8 }]}>
                {formatINR(youReceive || 0)}
              </Text>
              <Text style={[typography.labelSm, { color: colors.textMuted, marginTop: 4 }]}>
                from Vikram
              </Text>
            </ClayCard>
          </Pressable>
        </FadeSlideUp>

        {/* Quick Actions Bar */}
        <FadeSlideUp delay={200} style={styles.quickRow}>
          <Pressable
            onPress={() => navigate('AddExpense')}
            style={({ pressed }) => [
              styles.quickPrimary,
              shadows.limeGlow,
              { backgroundColor: colors.lime, transform: [{ scale: pressed ? 0.96 : 1 }] },
            ]}>
            <ZapIcon size={15} color={colors.onLime} />
            <Text style={[typography.labelLg, { color: colors.onLime }]}>Quick Split</Text>
          </Pressable>

          <Pressable
            onPress={() => resetTo('SettleUp')}
            style={({ pressed }) => [
              styles.quickSecondary,
              shadows.card,
              {
                backgroundColor: colors.surfaceCard,
                borderColor: colors.borderStrong,
                transform: [{ scale: pressed ? 0.96 : 1 }],
              },
            ]}>
            <Text style={{ fontSize: 13 }}>💵</Text>
            <Text style={[typography.labelLg, { color: colors.textPrimary }]}>Settle Bill</Text>
          </Pressable>

          <Pressable
            onPress={() => navigate('SummaryBalances')}
            style={({ pressed }) => [
              styles.quickIconBtn,
              shadows.card,
              {
                backgroundColor: colors.surfaceCard,
                borderColor: colors.borderStrong,
                transform: [{ scale: pressed ? 0.93 : 1 }],
              },
            ]}>
            <ChartBarsIcon size={18} color={colors.textPrimary} />
          </Pressable>
        </FadeSlideUp>

        {/* Recent Expenses */}
        <FadeSlideUp delay={260}>
          <View style={styles.sectionHead}>
            <View style={styles.sectionLeft}>
              <Text style={[typography.h3, { color: colors.textPrimary }]}>Recent Expenses</Text>
              <Badge label={`${recent.length} this week`} tone="neutral" />
            </View>
            <Pressable onPress={() => resetTo('ExpensesList')}>
              <Text style={[typography.labelMd, { color: colors.mode === 'dark' ? colors.lime : '#3F5500' }]}>
                See all
              </Text>
            </Pressable>
          </View>

          <View style={{ gap: 10 }}>
            {recent.map(exp => {
              const payer = getMember(exp.paidById);
              const isYouPayer = payer?.isCurrentUser;
              const yourShare = exp.shares.find(s => s.memberId === 'm1')?.amount || 0;
              const backAmount = exp.amount - yourShare;
              return (
                <Pressable
                  key={exp.id}
                  onPress={() => {
                    setSelectedExpenseId(exp.id);
                    navigate('ExpenseDetail');
                  }}
                  style={({ pressed }) => [{ transform: [{ scale: pressed ? 0.985 : 1 }] }]}>
                  <ClayCard padding={14} borderRadius={radius.xl}>
                    <View style={styles.expenseRow}>
                      <View
                        style={[
                          styles.catOrb,
                          {
                            backgroundColor: isYouPayer ? colors.limeSoftBg : colors.surfaceCardHigh,
                          },
                        ]}>
                        <CategoryIconGlyph
                          category={exp.category}
                          size={19}
                          color={isYouPayer ? (colors.mode === 'dark' ? colors.lime : '#3F5500') : colors.textSecondary}
                        />
                      </View>

                      <View style={{ flex: 1 }}>
                        <Text numberOfLines={1} style={[typography.subtitle, { color: colors.textPrimary, fontSize: 14 }]}>
                          {exp.title}
                        </Text>
                        <View style={styles.metaRow}>
                          <Badge
                            label={isYouPayer ? 'Paid by You' : `Paid by ${payer?.shortName.split(' ')[0] || 'Flatmate'}`}
                            tone={isYouPayer ? 'lime' : 'neutral'}
                          />
                          <Text style={[typography.labelSm, { color: colors.textMuted }]}>
                            • Split {exp.shares.length} ways
                          </Text>
                        </View>
                      </View>

                      <View style={{ alignItems: 'flex-end' }}>
                        <Text style={[typography.subtitle, { color: colors.textPrimary, fontWeight: '800' }]}>
                          {formatINR(exp.amount)}
                        </Text>
                        <Text
                          style={[
                            typography.labelSm,
                            {
                              color: isYouPayer
                                ? colors.mode === 'dark'
                                  ? colors.lime
                                  : '#3F5500'
                                : colors.coral,
                              marginTop: 2,
                            },
                          ]}>
                          {isYouPayer
                            ? `+${formatINR(backAmount)} back`
                            : `-${formatINR(yourShare)} share`}
                        </Text>
                      </View>
                    </View>
                  </ClayCard>
                </Pressable>
              );
            })}
          </View>
        </FadeSlideUp>

        {/* Quick Empty States preview shortcut */}
        <FadeSlideUp delay={320}>
          <Pressable
            onPress={() => {
              showToast('Opening Empty States showcase');
              navigate('EmptyStates');
            }}
            style={styles.previewLink}>
            <Text style={[typography.labelSm, { color: colors.textMuted }]}>
              View Empty States Design Showcase →
            </Text>
          </Pressable>
        </FadeSlideUp>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  roomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  roomPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: radius.full,
    borderWidth: 1,
  },
  heroHead: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  heroTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  walletOrb: {
    width: 34,
    height: 34,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroAmountRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 10,
    marginTop: 18,
    marginBottom: 16,
  },
  barTrack: {
    height: 6,
    borderRadius: 4,
    flexDirection: 'row',
    gap: 4,
    overflow: 'hidden',
  },
  barSeg: { height: '100%', borderRadius: 4 },
  barLegend: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  dualRow: { flexDirection: 'row', gap: 12 },
  insightHead: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  arrowOrb: {
    width: 26,
    height: 26,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quickRow: { flexDirection: 'row', gap: 10 },
  quickPrimary: {
    flex: 1.25,
    height: 48,
    borderRadius: radius.full,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
  },
  quickSecondary: {
    flex: 1.2,
    height: 48,
    borderRadius: radius.full,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
  },
  quickIconBtn: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionHead: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  sectionLeft: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  expenseRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  catOrb: {
    width: 44,
    height: 44,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 4 },
  previewLink: { alignSelf: 'center', paddingVertical: 8 },
});
