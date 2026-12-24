import React, { useMemo, useRef, useState } from 'react';
import {
  Animated,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CountUpCurrency, FadeSlideUp, PulseDot } from '../components/animated/MotionPrimitives';
import {
  CategoryIconGlyph,
  ChevronRightIcon,
  FilterIcon,
  SearchIcon,
} from '../components/icons/Icons';
import { Avatar } from '../components/ui/Avatar';
import { Badge } from '../components/ui/Badge';
import { ClayCard } from '../components/ui/ClayCard';
import { ScreenHeader } from '../components/ui/ScreenHeader';
import { useApp } from '../state/AppContext';
import { useTheme } from '../theme/ThemeContext';
import { radius, spacing, typography } from '../theme/tokens';
import { Expense } from '../types';
import { formatINR } from '../utils/format';

type FilterTab = 'all' | 'mine' | 'owed' | 'settled';

export function ExpensesListScreen() {
  const { expenses, getMember, navigate, resetTo, setSelectedExpenseId, showToast } = useApp();
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();

  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<FilterTab>('all');
  const spinAnim = useRef(new Animated.Value(0)).current;

  const filtered = useMemo(() => {
    return expenses.filter(exp => {
      const matchesQuery =
        !query.trim() ||
        exp.title.toLowerCase().includes(query.toLowerCase()) ||
        (exp.merchant || '').toLowerCase().includes(query.toLowerCase());
      if (!matchesQuery) return false;
      if (filter === 'mine') return exp.paidById === 'm1';
      if (filter === 'owed') return exp.paidById !== 'm1';
      if (filter === 'settled') return exp.shares.every(s => s.status !== 'pending');
      return true;
    });
  }, [expenses, filter, query]);

  const grouped = useMemo(() => {
    const map = new Map<string, Expense[]>();
    filtered.forEach(exp => {
      const list = map.get(exp.dateGroup) || [];
      list.push(exp);
      map.set(exp.dateGroup, list);
    });
    return Array.from(map.entries());
  }, [filtered]);

  const triggerRefresh = () => {
    spinAnim.setValue(0);
    Animated.timing(spinAnim, {
      toValue: 1,
      duration: 550,
      useNativeDriver: true,
    }).start();
    showToast('Ledger synced with flatmates');
  };

  const spinDeg = spinAnim.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] });

  return (
    <View style={[styles.screen, { backgroundColor: colors.canvas, paddingTop: Math.max(insets.top, 8) }]}>
      <ScreenHeader title="Expenses" showBrand showBell />

      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{
          paddingHorizontal: spacing.margin,
          paddingTop: 6,
          paddingBottom: Math.max(insets.bottom, 16) + 108,
          gap: 14,
        }}>
        {/* Search + Filter */}
        <FadeSlideUp delay={0} style={styles.searchRow}>
          <View
            style={[
              styles.searchBox,
              { backgroundColor: colors.surfaceCard, borderColor: colors.borderStrong },
            ]}>
            <SearchIcon size={17} color={colors.textMuted} />
            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder="Search bills, flatmates..."
              placeholderTextColor={colors.textMuted}
              style={[styles.searchInput, { color: colors.textPrimary }]}
            />
          </View>
          <Pressable
            onPress={() => showToast('Filter: October 2024 • All Categories')}
            style={[
              styles.filterBtn,
              { backgroundColor: colors.surfaceCard, borderColor: colors.borderStrong },
            ]}>
            <FilterIcon size={18} color={colors.textPrimary} />
          </Pressable>
        </FadeSlideUp>

        {/* Filter Chips */}
        <FadeSlideUp delay={60}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
            {[
              { id: 'all' as const, label: `✓ All Expenses  ${expenses.length}` },
              { id: 'mine' as const, label: `Paid by me  ${expenses.filter(e => e.paidById === 'm1').length}` },
              { id: 'owed' as const, label: `Involving me  ${expenses.filter(e => e.paidById !== 'm1').length}` },
              { id: 'settled' as const, label: 'Settled' },
            ].map(tab => {
              const active = filter === tab.id;
              return (
                <Pressable
                  key={tab.id}
                  onPress={() => setFilter(tab.id)}
                  style={[
                    styles.chip,
                    {
                      backgroundColor: active ? colors.lime : colors.surfaceCard,
                      borderColor: active ? colors.lime : colors.border,
                    },
                  ]}>
                  <Text
                    style={[
                      typography.labelMd,
                      { color: active ? colors.onLime : colors.textSecondary },
                    ]}>
                    {tab.label}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>
        </FadeSlideUp>

        {/* Monthly Total Hero Card */}
        <FadeSlideUp delay={120}>
          <ClayCard variant="hero" padding={18} borderRadius={radius.xxl}>
            <View style={styles.summaryRow}>
              <View>
                <View style={styles.monthLabelRow}>
                  <PulseDot size={6} color={colors.lime} />
                  <Text style={[typography.labelSm, { color: colors.textOnHeroSecondary }]}>
                    OCTOBER 2024
                  </Text>
                </View>
                <View style={styles.amountRow}>
                  <CountUpCurrency
                    value={32450}
                    style={[typography.currencyLg, { color: colors.textOnHero }]}
                  />
                  <Text style={[typography.labelSm, { color: colors.textOnHeroSecondary }]}>
                    total spent
                  </Text>
                </View>
              </View>

              <View style={{ alignItems: 'flex-end', gap: 10 }}>
                <Pressable
                  onPress={triggerRefresh}
                  style={[styles.refreshOrb, { backgroundColor: colors.limeSoftBg, borderColor: colors.limeBorder }]}>
                  <Animated.Text style={{ color: colors.lime, fontSize: 16, transform: [{ rotate: spinDeg }] }}>
                    ↻
                  </Animated.Text>
                </Pressable>
                <Badge label="4 flatmates active" tone="mint" leftDot />
              </View>
            </View>
          </ClayCard>
        </FadeSlideUp>

        {/* Date-grouped feed */}
        {grouped.length === 0 ? (
          <FadeSlideUp delay={150}>
            <ClayCard padding={28} borderRadius={radius.xxl} style={{ alignItems: 'center', gap: 8 }}>
              <Text style={{ fontSize: 36 }}>🧾</Text>
              <Text style={[typography.h3, { color: colors.textPrimary }]}>No matching expenses</Text>
              <Text style={[typography.body, { color: colors.textSecondary, textAlign: 'center' }]}>
                Try another search or switch filters to see all room bills.
              </Text>
            </ClayCard>
          </FadeSlideUp>
        ) : (
          grouped.map(([groupTitle, list], gIdx) => {
            const groupTotal = list.reduce((a, b) => a + b.amount, 0);
            return (
              <FadeSlideUp key={groupTitle} delay={170 + gIdx * 60}>
                <View style={styles.groupHead}>
                  <View style={styles.groupLeft}>
                    <Text style={[typography.labelLg, { color: colors.textPrimary }]}>{groupTitle}</Text>
                    <View style={[styles.limeDot, { backgroundColor: colors.lime }]} />
                  </View>
                  <Text style={[typography.labelSm, { color: colors.textMuted }]}>
                    {formatINR(groupTotal)} total
                  </Text>
                </View>

                <View style={{ gap: 10 }}>
                  {list.map(exp => {
                    const payer = getMember(exp.paidById);
                    const isYou = payer?.isCurrentUser;
                    const yourShare = exp.shares.find(s => s.memberId === 'm1')?.amount || 0;
                    const lent = exp.amount - yourShare;
                    return (
                      <Pressable
                        key={exp.id}
                        onPress={() => {
                          setSelectedExpenseId(exp.id);
                          navigate('ExpenseDetail');
                        }}
                        style={({ pressed }) => [{ transform: [{ scale: pressed ? 0.985 : 1 }] }]}>
                        <ClayCard padding={14} borderRadius={radius.xl}>
                          <View style={styles.cardTop}>
                            <View
                              style={[
                                styles.catBox,
                                { backgroundColor: isYou ? colors.limeSoftBg : colors.coralBg },
                              ]}>
                              <CategoryIconGlyph
                                category={exp.category}
                                size={20}
                                color={isYou ? (colors.mode === 'dark' ? colors.lime : '#3F5500') : colors.coral}
                              />
                            </View>
                            <View style={{ flex: 1 }}>
                              <Text numberOfLines={1} style={[typography.subtitle, { color: colors.textPrimary, fontSize: 15 }]}>
                                {exp.title}
                              </Text>
                              <View style={styles.payerInline}>
                                <Avatar initials={payer?.initials || 'WK'} color={payer?.color || '#BEF226'} size={18} />
                                <Text style={[typography.labelSm, { color: colors.textSecondary }]}>
                                  Paid by {isYou ? 'Alex (You)' : payer?.shortName.split(' ')[0]}
                                </Text>
                              </View>
                            </View>
                            <Text style={[typography.subtitle, { color: colors.textPrimary, fontWeight: '800' }]}>
                              {formatINR(exp.amount)}
                            </Text>
                          </View>

                          <View style={styles.cardBottom}>
                            <View style={styles.badgesInline}>
                              <Badge
                                label={isYou ? `↓ You lent ${formatINR(lent)}` : `↑ You owe ${formatINR(yourShare)}`}
                                tone={isYou ? 'lime' : 'coral'}
                              />
                              <Badge label={`${exp.shares.length} members`} tone="neutral" />
                            </View>
                            <ChevronRightIcon size={14} color={colors.textMuted} />
                          </View>
                        </ClayCard>
                      </Pressable>
                    );
                  })}
                </View>
              </FadeSlideUp>
            );
          })
        )}

        {/* Settled nudge banner */}
        <FadeSlideUp delay={340}>
          <Pressable onPress={() => resetTo('SettleUp')}>
            <ClayCard variant="high" padding={14} borderRadius={radius.xl}>
              <View style={styles.bannerRow}>
                <View style={[styles.thumbOrb, { backgroundColor: colors.limeSoftBg }]}>
                  <Text style={{ fontSize: 18 }}>👍</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={[typography.labelLg, { color: colors.textPrimary }]}>
                    All settled up with Vikram & Priya!
                  </Text>
                  <Text style={[typography.labelSm, { color: colors.textSecondary, marginTop: 2 }]}>
                    Only Rahul has 1 pending split remaining.{' '}
                    <Text style={{ color: colors.mode === 'dark' ? colors.lime : '#3F5500', textDecorationLine: 'underline' }}>
                      Settle now →
                    </Text>
                  </Text>
                </View>
              </View>
            </ClayCard>
          </Pressable>
        </FadeSlideUp>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  searchRow: { flexDirection: 'row', gap: 10 },
  searchBox: {
    flex: 1,
    height: 48,
    borderRadius: radius.full,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    gap: 10,
  },
  searchInput: { flex: 1, fontSize: 14, paddingVertical: 0 },
  filterBtn: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: radius.full,
    borderWidth: 1,
  },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  monthLabelRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 4 },
  amountRow: { flexDirection: 'row', alignItems: 'baseline', gap: 8 },
  refreshOrb: {
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  groupHead: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  groupLeft: { flexDirection: 'row', alignItems: 'center', gap: 7 },
  limeDot: { width: 6, height: 6, borderRadius: 3 },
  cardTop: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  catBox: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  payerInline: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 4 },
  cardBottom: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 12,
  },
  badgesInline: { flexDirection: 'row', gap: 8 },
  bannerRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  thumbOrb: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
