import React, { useMemo, useRef, useState } from 'react';
import {
  Animated,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ConfettiBurst, FadeSlideUp } from '../components/animated/MotionPrimitives';
import { ArrowRightIcon, CheckIcon, ChevronDownIcon, CloseIcon } from '../components/icons/Icons';
import { Avatar } from '../components/ui/Avatar';
import { ClayCard } from '../components/ui/ClayCard';
import { ScreenHeader } from '../components/ui/ScreenHeader';
import { TactileButton } from '../components/ui/TactileButton';
import { ToggleSwitch } from '../components/ui/ToggleSwitch';
import { useApp } from '../state/AppContext';
import { useTheme } from '../theme/ThemeContext';
import { radius, spacing, typography } from '../theme/tokens';
import { ExpenseCategory, SplitMode } from '../types';
import { formatINR } from '../utils/format';

const CATEGORIES: { id: ExpenseCategory; label: string; emoji: string }[] = [
  { id: 'groceries', label: 'Groceries', emoji: '🛒' },
  { id: 'rent', label: 'Rent', emoji: '🏢' },
  { id: 'utilities', label: 'Utilities', emoji: '⚡' },
  { id: 'dining', label: 'Dining', emoji: '🍽' },
  { id: 'internet', label: 'Wi-Fi', emoji: '📶' },
  { id: 'housekeeping', label: 'Cleaning', emoji: '🧹' },
];

export function AddExpenseScreen() {
  const { members, addExpense, goBack, showToast } = useApp();
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();

  const [amountStr, setAmountStr] = useState('2850');
  const [title, setTitle] = useState('Whole Foods Grocery Run');
  const [category, setCategory] = useState<ExpenseCategory>('groceries');
  const [paidById, setPaidById] = useState<string>(members[0].id);
  const [selectedIds, setSelectedIds] = useState<string[]>(members.map(m => m.id));
  const [splitEqually, setSplitEqually] = useState(true);
  const [splitMode, setSplitMode] = useState<SplitMode>('equal');
  const [burst, setBurst] = useState(false);

  const amountScale = useRef(new Animated.Value(1)).current;

  const amountNum = useMemo(() => Number(amountStr.replace(/[^\d.]/g, '')) || 0, [amountStr]);
  const perPerson = useMemo(
    () => (selectedIds.length > 0 ? amountNum / selectedIds.length : 0),
    [amountNum, selectedIds.length],
  );

  const payer = members.find(m => m.id === paidById) || members[0];

  const bumpAmount = (delta: number) => {
    const next = Math.max(0, amountNum + delta);
    setAmountStr(String(Math.round(next)));
    amountScale.setValue(1);
    Animated.sequence([
      Animated.timing(amountScale, { toValue: 1.09, duration: 90, useNativeDriver: true }),
      Animated.spring(amountScale, { toValue: 1, speed: 24, bounciness: 10, useNativeDriver: true }),
    ]).start();
  };

  const toggleParticipant = (id: string) => {
    setSelectedIds(prev => {
      if (prev.includes(id)) {
        if (prev.length === 1) {
          showToast('At least 1 flatmate required', 'coral');
          return prev;
        }
        return prev.filter(x => x !== id);
      }
      return [...prev, id];
    });
  };

  const cyclePayer = () => {
    const idx = members.findIndex(m => m.id === paidById);
    const next = members[(idx + 1) % members.length];
    setPaidById(next.id);
    showToast(`Paid by ${next.name}`);
  };

  const handleSave = () => {
    if (amountNum <= 0) {
      showToast('Enter an expense amount first', 'coral');
      return;
    }
    setBurst(true);
    addExpense({
      title,
      amount: amountNum,
      category,
      paidById,
      splitMode,
      participantIds: selectedIds,
    });
    setTimeout(() => {
      setBurst(false);
      goBack();
    }, 650);
  };

  return (
    <KeyboardAvoidingView
      style={[styles.screen, { backgroundColor: colors.canvas, paddingTop: Math.max(insets.top, 8) }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScreenHeader title="Add Expense" showBack />

      <ConfettiBurst active={burst} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{
          paddingHorizontal: spacing.margin,
          paddingTop: 6,
          paddingBottom: Math.max(insets.bottom, 20) + 100,
          gap: 16,
        }}>
        {/* Amount Hero Card */}
        <FadeSlideUp delay={0}>
          <ClayCard variant="hero" padding={20} borderRadius={radius.xxl}>
            <Text style={[typography.labelSm, styles.center, { color: colors.textOnHeroSecondary }]}>
              💵  TOTAL EXPENSE
            </Text>

            <Animated.View
              style={[styles.amountInputRow, { transform: [{ scale: amountScale }] }]}>
              <Text style={[typography.currencyLg, { color: colors.lime }]}>₹</Text>
              <TextInput
                value={amountStr}
                onChangeText={setAmountStr}
                keyboardType="decimal-pad"
                style={[styles.amountInput, { color: colors.textOnHero }]}
                placeholder="0"
                placeholderTextColor="rgba(255,255,255,0.3)"
              />
              {amountStr.length > 0 ? (
                <Pressable onPress={() => setAmountStr('')} style={styles.clearBtn}>
                  <CloseIcon size={15} color={colors.textOnHeroSecondary} />
                </Pressable>
              ) : null}
            </Animated.View>

            <View style={styles.quickChipsRow}>
              {[100, 500, 1000].map(val => (
                <Pressable
                  key={val}
                  onPress={() => bumpAmount(val)}
                  style={({ pressed }) => [
                    styles.quickChip,
                    {
                      backgroundColor: 'rgba(255,255,255,0.08)',
                      borderColor: 'rgba(255,255,255,0.14)',
                      transform: [{ scale: pressed ? 0.92 : 1 }],
                    },
                  ]}>
                  <Text style={[typography.labelMd, { color: '#FFFFFF' }]}>
                    +₹{val.toLocaleString('en-IN')}
                  </Text>
                </Pressable>
              ))}
            </View>
          </ClayCard>
        </FadeSlideUp>

        {/* Description */}
        <FadeSlideUp delay={70}>
          <Text style={[typography.labelLg, { color: colors.textPrimary, marginBottom: 8 }]}>
            Expense Description
          </Text>
          <ClayCard padding={12} borderRadius={radius.lg} active>
            <View style={styles.descRow}>
              <Text style={{ fontSize: 18 }}>🧾</Text>
              <TextInput
                value={title}
                onChangeText={setTitle}
                placeholder="What was this for?"
                placeholderTextColor={colors.textMuted}
                style={[styles.descInput, { color: colors.textPrimary }]}
              />
              {title.length > 0 ? (
                <Pressable onPress={() => setTitle('')} style={styles.clearBtn}>
                  <CloseIcon size={14} color={colors.textMuted} />
                </Pressable>
              ) : null}
            </View>
          </ClayCard>
        </FadeSlideUp>

        {/* Category horizontal strip */}
        <FadeSlideUp delay={130}>
          <View style={styles.sectionHead}>
            <Text style={[typography.labelLg, { color: colors.textPrimary }]}>Category</Text>
            <Text style={[typography.labelSm, { color: colors.textMuted }]}>
              {CATEGORIES.length} Categories
            </Text>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
            {CATEGORIES.map(cat => {
              const active = cat.id === category;
              return (
                <Pressable
                  key={cat.id}
                  onPress={() => setCategory(cat.id)}
                  style={[
                    styles.catChip,
                    {
                      backgroundColor: active ? colors.lime : colors.surfaceCard,
                      borderColor: active ? colors.lime : colors.border,
                    },
                  ]}>
                  <Text style={{ fontSize: 14 }}>{cat.emoji}</Text>
                  <Text
                    style={[
                      typography.labelMd,
                      { color: active ? colors.onLime : colors.textPrimary },
                    ]}>
                    {cat.label}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>
        </FadeSlideUp>

        {/* Paid By */}
        <FadeSlideUp delay={190}>
          <Text style={[typography.labelLg, { color: colors.textPrimary, marginBottom: 8 }]}>
            Paid By
          </Text>
          <Pressable onPress={cyclePayer}>
            <ClayCard padding={12} borderRadius={radius.xl}>
              <View style={styles.payerRow}>
                <Avatar initials={payer.initials} color={payer.color} size={42} ring={payer.isCurrentUser} />
                <View style={{ flex: 1 }}>
                  <Text style={[typography.subtitle, { color: colors.textPrimary, fontSize: 14 }]}>
                    {payer.isCurrentUser ? 'You (Alex)' : payer.name}
                  </Text>
                  <Text style={[typography.labelSm, { color: colors.textSecondary }]}>
                    Personal Card (•••• 4821)
                  </Text>
                </View>
                <View
                  style={[
                    styles.changePill,
                    { backgroundColor: colors.surfaceCardHigh, borderColor: colors.borderStrong },
                  ]}>
                  <Text style={[typography.labelSm, { color: colors.textPrimary }]}>Change</Text>
                  <ChevronDownIcon size={12} color={colors.textSecondary} />
                </View>
              </View>
            </ClayCard>
          </Pressable>
        </FadeSlideUp>

        {/* Split Between 2x2 Grid */}
        <FadeSlideUp delay={250}>
          <View style={styles.sectionHead}>
            <View>
              <Text style={[typography.labelLg, { color: colors.textPrimary }]}>Split Between</Text>
              <Text style={[typography.labelSm, { color: colors.textSecondary }]}>
                Tap flatmates to include or exclude
              </Text>
            </View>
            <Text style={[typography.labelSm, { color: colors.mode === 'dark' ? colors.lime : '#3F5500' }]}>
              {selectedIds.length} Selected
            </Text>
          </View>

          <View style={styles.grid}>
            {members.map(m => {
              const selected = selectedIds.includes(m.id);
              return (
                <Pressable
                  key={m.id}
                  onPress={() => toggleParticipant(m.id)}
                  style={[
                    styles.flatmateTile,
                    {
                      backgroundColor: selected ? colors.surfaceCardHigh : colors.surfaceCard,
                      borderColor: selected ? colors.lime : colors.border,
                    },
                  ]}>
                  <Avatar initials={m.initials} color={m.color} size={34} />
                  <View style={{ flex: 1 }}>
                    <Text numberOfLines={1} style={[typography.labelMd, { color: colors.textPrimary }]}>
                      {m.shortName}
                    </Text>
                    <Text style={[typography.labelSm, { color: colors.textSecondary }]}>
                      {selected ? `1/${selectedIds.length} Split` : 'Excluded'}
                    </Text>
                  </View>
                  <View
                    style={[
                      styles.checkOrb,
                      {
                        backgroundColor: selected ? colors.lime : 'transparent',
                        borderColor: selected ? colors.lime : colors.borderStrong,
                      },
                    ]}>
                    {selected ? <CheckIcon size={11} color={colors.onLime} /> : null}
                  </View>
                </Pressable>
              );
            })}
          </View>
        </FadeSlideUp>

        {/* Split Mode & Live Per-Person Card */}
        <FadeSlideUp delay={310}>
          <ClayCard padding={16} borderRadius={radius.xl} style={{ gap: 14 }}>
            <View style={styles.payerRow}>
              <View style={[styles.scaleOrb, { backgroundColor: colors.limeSoftBg }]}>
                <Text style={{ fontSize: 16 }}>⚖</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[typography.subtitle, { color: colors.textPrimary, fontSize: 14 }]}>
                  Split Equally
                </Text>
                <Text style={[typography.labelSm, { color: colors.textSecondary }]}>
                  Divide bill in identical shares
                </Text>
              </View>
              <ToggleSwitch
                value={splitEqually}
                onValueChange={v => {
                  setSplitEqually(v);
                  setSplitMode(v ? 'equal' : 'custom');
                }}
              />
            </View>

            <View style={styles.modeRow}>
              {[
                { id: 'equal' as const, label: 'Equal Split' },
                { id: 'room_size' as const, label: 'Room Size' },
                { id: 'custom' as const, label: 'Custom %' },
              ].map(opt => {
                const active = splitMode === opt.id;
                return (
                  <Pressable
                    key={opt.id}
                    onPress={() => {
                      setSplitMode(opt.id);
                      setSplitEqually(opt.id === 'equal');
                    }}
                    style={[
                      styles.modePill,
                      {
                        backgroundColor: active ? colors.lime : colors.surfaceCardHigh,
                        borderColor: active ? colors.lime : colors.border,
                      },
                    ]}>
                    <Text
                      style={[
                        typography.labelSm,
                        { color: active ? colors.onLime : colors.textSecondary },
                      ]}>
                      {opt.label}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            <View
              style={[
                styles.liveTotalBar,
                { backgroundColor: colors.surfaceInput, borderColor: colors.border },
              ]}>
              <Text style={[typography.labelMd, { color: colors.textSecondary }]}>
                ●  {splitMode === 'equal' ? 'Equal split' : splitMode === 'room_size' ? 'Weighted split' : 'Custom split'} ({selectedIds.length} people)
              </Text>
              <Text style={[typography.subtitle, { color: colors.textPrimary, fontWeight: '800' }]}>
                {formatINR(perPerson, true)}
                <Text style={[typography.labelSm, { color: colors.textMuted }]}> / person</Text>
              </Text>
            </View>
          </ClayCard>
        </FadeSlideUp>
      </ScrollView>

      {/* Bottom Save Button */}
      <View
        style={[
          styles.stickyFooter,
          {
            backgroundColor: colors.canvas,
            borderTopColor: colors.border,
            paddingBottom: Math.max(insets.bottom, 14),
          },
        ]}>
        <TactileButton
          label="Save Expense"
          pulse
          rightIcon={<ArrowRightIcon size={18} color={colors.onLime} />}
          onPress={handleSave}
        />
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  center: { textAlign: 'center' },
  amountInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
    gap: 8,
  },
  amountInput: {
    fontSize: 40,
    fontWeight: '800',
    letterSpacing: -1,
    minWidth: 120,
    textAlign: 'center',
    paddingVertical: 4,
  },
  clearBtn: { padding: 6 },
  quickChipsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 10,
    marginTop: 12,
  },
  quickChip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: radius.full,
    borderWidth: 1,
  },
  descRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  descInput: { flex: 1, fontSize: 15, fontWeight: '600', paddingVertical: 4 },
  sectionHead: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  catChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: radius.full,
    borderWidth: 1,
  },
  payerRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  changePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: radius.full,
    borderWidth: 1,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  flatmateTile: {
    width: '48.4%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: 10,
    borderRadius: radius.lg,
    borderWidth: 1.5,
  },
  checkOrb: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scaleOrb: {
    width: 38,
    height: 38,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modeRow: { flexDirection: 'row', gap: 8 },
  modePill: {
    flex: 1,
    paddingVertical: 9,
    borderRadius: radius.full,
    borderWidth: 1,
    alignItems: 'center',
  },
  liveTotalBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 14,
    borderWidth: 1,
  },
  stickyFooter: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: spacing.margin,
    paddingTop: 12,
    borderTopWidth: 1,
  },
});
