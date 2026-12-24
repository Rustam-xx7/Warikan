import React, { useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { FadeSlideUp } from '../components/animated/MotionPrimitives';
import { CategoryIconGlyph, CheckIcon, CloseIcon, HomeIcon, ReceiptIcon } from '../components/icons/Icons';
import { Avatar } from '../components/ui/Avatar';
import { Badge } from '../components/ui/Badge';
import { ClayCard } from '../components/ui/ClayCard';
import { ScreenHeader } from '../components/ui/ScreenHeader';
import { TactileButton } from '../components/ui/TactileButton';
import { useApp } from '../state/AppContext';
import { useTheme } from '../theme/ThemeContext';
import { radius, spacing, typography } from '../theme/tokens';
import { formatINR } from '../utils/format';

export function ExpenseDetailScreen() {
  const {
    expenses,
    selectedExpenseId,
    activeRoom,
    getMember,
    pingExpenseShare,
    pingAllPendingOnExpense,
    deleteExpense,
    goBack,
    showToast,
  } = useApp();
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();

  const [selectedRowId, setSelectedRowId] = useState<string | null>(null);
  const [receiptOpen, setReceiptOpen] = useState(false);
  const [sentAll, setSentAll] = useState(false);

  const expense = expenses.find(e => e.id === selectedExpenseId) || expenses[0];

  if (!expense) {
    return (
      <View style={[styles.screen, { backgroundColor: colors.canvas, paddingTop: Math.max(insets.top, 8) }]}>
        <ScreenHeader title="Expense Details" showBack />
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 }}>
          <Text style={[typography.h3, { color: colors.textPrimary }]}>Expense not found</Text>
        </View>
      </View>
    );
  }

  const payer = getMember(expense.paidById);
  const perPerson = expense.amount / Math.max(1, expense.shares.length);
  const paidCount = expense.shares.filter(s => s.status !== 'pending').length;

  return (
    <View style={[styles.screen, { backgroundColor: colors.canvas, paddingTop: Math.max(insets.top, 8) }]}>
      <ScreenHeader title="Expense Details" showBack />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: spacing.margin,
          paddingTop: 4,
          paddingBottom: Math.max(insets.bottom, 20) + 32,
          gap: 16,
        }}>
        {/* Top meta bar */}
        <FadeSlideUp delay={0} style={styles.metaBar}>
          <View style={styles.metaLeft}>
            <View style={[styles.verifyDot, { backgroundColor: colors.lime }]}>
              <CheckIcon size={10} color={colors.onLime} />
            </View>
            <Text style={[typography.labelMd, { color: colors.textSecondary }]}>
              Expense ID {expense.refCode}
            </Text>
          </View>
          <View style={styles.metaRight}>
            <Pressable
              onPress={() => setReceiptOpen(true)}
              style={[styles.miniOrb, { backgroundColor: colors.surfaceCard, borderColor: colors.borderStrong }]}>
              <ReceiptIcon size={15} color={colors.textPrimary} />
            </Pressable>
            <Pressable
              onPress={() => showToast('Export PDF or Share link')}
              style={[styles.miniOrb, { backgroundColor: colors.surfaceCard, borderColor: colors.borderStrong }]}>
              <Text style={{ color: colors.textPrimary, fontWeight: '800' }}>⋯</Text>
            </Pressable>
          </View>
        </FadeSlideUp>

        {/* Hero Expense Card */}
        <FadeSlideUp delay={70}>
          <ClayCard variant="hero" padding={20} borderRadius={radius.xxl}>
            <View style={styles.heroChips}>
              <View style={[styles.catPill, { backgroundColor: colors.lime }]}>
                <CategoryIconGlyph category={expense.category} size={13} color={colors.onLime} />
                <Text style={[typography.labelSm, { color: colors.onLime, textTransform: 'capitalize' }]}>
                  {expense.category}
                </Text>
              </View>
              <View style={[styles.roomTag, { backgroundColor: 'rgba(255,255,255,0.1)' }]}>
                <HomeIcon size={11} color={colors.lime} />
                <Text style={[typography.labelSm, { color: '#FFFFFF' }]}>{activeRoom.name}</Text>
              </View>
            </View>

            <Text style={[typography.h1, { color: '#FFFFFF', marginTop: 14 }]}>
              {expense.title}
            </Text>

            <View style={styles.amountRow}>
              <Text style={[typography.currencyLg, { color: colors.lime }]}>
                {formatINR(expense.amount)}
              </Text>
              <Text style={[typography.body, { color: colors.textOnHeroSecondary }]}>total spend</Text>
            </View>

            <View style={styles.heroFoot}>
              <Text style={[typography.labelMd, { color: colors.textOnHeroSecondary }]}>
                Paid by <Text style={{ color: '#FFFFFF', fontWeight: '700' }}>{payer?.shortName || 'Alex (You)'}</Text>
              </Text>
              <Text style={[typography.labelSm, { color: colors.textMuted }]}>
                {expense.dateLabel} · {expense.timeLabel}
              </Text>
            </View>
          </ClayCard>
        </FadeSlideUp>

        {/* Split Ratio Banner */}
        <FadeSlideUp delay={130}>
          <ClayCard padding={14} borderRadius={radius.xl}>
            <View style={styles.bannerRow}>
              <View style={[styles.pieOrb, { backgroundColor: colors.limeSoftBg, borderColor: colors.limeBorder }]}>
                <Text style={{ fontSize: 18 }}>◔</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text numberOfLines={1} style={[typography.labelLg, { color: colors.textPrimary }]}>
                  Split equally among {expense.shares.length} flatmates
                </Text>
                <Text style={[typography.labelMd, { color: colors.textSecondary, marginTop: 2 }]}>
                  <Text style={{ color: colors.textPrimary, fontWeight: '800' }}>
                    {formatINR(perPerson, true)}
                  </Text>{' '}
                  each person's portion
                </Text>
              </View>
              <Badge label={`${paidCount}/${expense.shares.length} Paid`} tone="neutral" />
            </View>
          </ClayCard>
        </FadeSlideUp>

        {/* Individual Breakdown */}
        <FadeSlideUp delay={190}>
          <ClayCard padding={16} borderRadius={radius.xxl}>
            <View style={styles.cardHead}>
              <Text style={[typography.h3, { color: colors.textPrimary }]}>Individual Breakdown</Text>
              <Text style={[typography.labelSm, { color: colors.textSecondary }]}>
                {expense.shares.length} Shares
              </Text>
            </View>

            <View style={{ gap: 6 }}>
              {expense.shares.map(share => {
                const member = getMember(share.memberId);
                if (!member) return null;
                const isSelected = selectedRowId === member.id;
                const getsBack = expense.amount - share.amount;
                return (
                  <Pressable
                    key={member.id}
                    onPress={() => {
                      setSelectedRowId(member.id);
                      showToast(`${member.name} · ${formatINR(share.amount, true)}`);
                    }}
                    style={[
                      styles.memberRow,
                      {
                        backgroundColor: isSelected ? colors.limeSoftBg : 'transparent',
                        borderColor: isSelected ? colors.limeBorder : colors.border,
                      },
                    ]}>
                    <Avatar
                      initials={member.initials}
                      color={member.color}
                      size={40}
                      ring={share.status === 'payer'}
                    />
                    <View style={{ flex: 1 }}>
                      <View style={styles.nameInline}>
                        <Text numberOfLines={1} style={[typography.labelLg, { color: colors.textPrimary }]}>
                          {member.name}
                        </Text>
                        {member.isCurrentUser ? (
                          <Text style={[typography.labelSm, { color: colors.mode === 'dark' ? colors.lime : '#3F5500' }]}>
                            (You)
                          </Text>
                        ) : null}
                      </View>
                      <Text
                        numberOfLines={1}
                        style={[
                          typography.labelSm,
                          {
                            color: share.status === 'pending' ? colors.coral : colors.textSecondary,
                            marginTop: 2,
                          },
                        ]}>
                        {share.status === 'payer'
                          ? `Paid ${formatINR(expense.amount)} · Gets back ${formatINR(getsBack, true)}`
                          : share.status === 'paid'
                          ? `Share: ${formatINR(share.amount, true)} ${share.note || '· via UPI'}`
                          : `Owes ${formatINR(share.amount, true)}`}
                      </Text>
                    </View>

                    {share.status === 'payer' ? (
                      <Badge label="Settled / Payer" tone="lime" solid />
                    ) : share.status === 'paid' ? (
                      <Badge label="Paid · Confirmed" tone="mint" />
                    ) : (
                      <Pressable
                        onPress={() => pingExpenseShare(expense.id, member.id)}
                        style={[
                          styles.pingBtn,
                          {
                            backgroundColor: share.pinged ? colors.limeSoftBg : colors.coralBg,
                            borderColor: share.pinged ? colors.limeBorder : colors.coralBorder,
                          },
                        ]}>
                        <Text
                          style={[
                            typography.labelSm,
                            {
                              color: share.pinged
                                ? colors.mode === 'dark'
                                  ? colors.lime
                                  : '#3F5500'
                                : colors.coral,
                            },
                          ]}>
                          {share.pinged ? '✓ Pinged' : 'Pending'}
                        </Text>
                      </Pressable>
                    )}
                  </Pressable>
                );
              })}
            </View>
          </ClayCard>
        </FadeSlideUp>

        {/* Receipt Attachment */}
        <FadeSlideUp delay={250}>
          <ClayCard variant="high" padding={14} borderRadius={radius.xl}>
            <View style={styles.bannerRow}>
              <View style={[styles.clipOrb, { backgroundColor: colors.surfaceCardHighest }]}>
                <Text style={{ fontSize: 16 }}>📎</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[typography.labelLg, { color: colors.textPrimary }]}>Receipt attached</Text>
                <Text numberOfLines={1} style={[typography.labelSm, { color: colors.textSecondary }]}>
                  Created by {payer?.name || 'Alex Morgan'} with receipt preview
                </Text>
              </View>
              <Pressable
                onPress={() => setReceiptOpen(true)}
                style={[styles.viewBtn, { backgroundColor: colors.surfaceCardHighest, borderColor: colors.borderStrong }]}>
                <Text style={[typography.labelSm, { color: colors.textPrimary }]}>View</Text>
              </Pressable>
            </View>
          </ClayCard>
        </FadeSlideUp>

        {/* Bottom actions */}
        <FadeSlideUp delay={310} style={{ gap: 12 }}>
          <TactileButton
            label={sentAll ? '✓  Nudges Sent via WhatsApp & Push!' : '🔔  Send Reminder to Pending'}
            pulse={!sentAll}
            variant={sentAll ? 'secondary' : 'primary'}
            onPress={() => {
              setSentAll(true);
              pingAllPendingOnExpense(expense.id);
              setTimeout(() => setSentAll(false), 2600);
            }}
          />

          <View style={styles.footerLinks}>
            <Pressable onPress={() => showToast('Editor mode coming with backend')}>
              <Text style={[typography.labelMd, { color: colors.textSecondary }]}>✏️  Edit Expense</Text>
            </Pressable>
            <Text style={{ color: colors.textMuted }}>•</Text>
            <Pressable
              onPress={() => {
                deleteExpense(expense.id);
                goBack();
              }}>
              <Text style={[typography.labelMd, { color: colors.coral }]}>🗑  Delete</Text>
            </Pressable>
          </View>
        </FadeSlideUp>
      </ScrollView>

      {/* Receipt Preview Modal */}
      <Modal
        visible={receiptOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setReceiptOpen(false)}>
        <Pressable style={[styles.modalOverlay, { backgroundColor: colors.overlay }]} onPress={() => setReceiptOpen(false)}>
          <Pressable
            onPress={e => e.stopPropagation()}
            style={[
              styles.modalCard,
              { backgroundColor: colors.surfaceHero, borderColor: colors.borderStrong },
            ]}>
            <View style={styles.modalHead}>
              <Text style={[typography.h3, { color: '#FFFFFF' }]}>Receipt {expense.refCode}</Text>
              <Pressable onPress={() => setReceiptOpen(false)} style={styles.modalClose}>
                <CloseIcon size={16} color="#FFFFFF" />
              </Pressable>
            </View>
            <View style={styles.modalBody}>
              <View style={styles.modalLine}>
                <Text style={[typography.body, { color: colors.textOnHeroSecondary }]}>Merchant</Text>
                <Text style={[typography.labelLg, { color: '#FFFFFF' }]}>
                  {expense.merchant || expense.title}
                </Text>
              </View>
              <View style={styles.modalLine}>
                <Text style={[typography.body, { color: colors.textOnHeroSecondary }]}>Date</Text>
                <Text style={[typography.labelMd, { color: '#FFFFFF' }]}>
                  {expense.dateLabel} · {expense.timeLabel}
                </Text>
              </View>
              <View style={styles.modalLine}>
                <Text style={[typography.body, { color: colors.textOnHeroSecondary }]}>Category</Text>
                <Badge label={expense.category.toUpperCase()} tone="lime" />
              </View>
              <View style={styles.modalTotal}>
                <Text style={[typography.body, { color: colors.textOnHeroSecondary }]}>Total Paid</Text>
                <Text style={[typography.currencyMd, { color: colors.lime }]}>
                  {formatINR(expense.amount, true)}
                </Text>
              </View>
            </View>
            <TactileButton label="Done" onPress={() => setReceiptOpen(false)} />
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  metaBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  metaLeft: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  verifyDot: { width: 18, height: 18, borderRadius: 9, alignItems: 'center', justifyContent: 'center' },
  metaRight: { flexDirection: 'row', gap: 8 },
  miniOrb: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroChips: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  catPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: radius.full,
  },
  roomTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: radius.full,
  },
  amountRow: { flexDirection: 'row', alignItems: 'baseline', gap: 8, marginTop: 8 },
  heroFoot: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 14,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.1)',
  },
  bannerRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  pieOrb: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardHead: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  memberRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 10,
    borderRadius: 16,
    borderWidth: 1,
  },
  nameInline: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  pingBtn: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: radius.full,
    borderWidth: 1,
  },
  clipOrb: { width: 38, height: 38, borderRadius: 19, alignItems: 'center', justifyContent: 'center' },
  viewBtn: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: radius.full,
    borderWidth: 1,
  },
  footerLinks: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 20,
    paddingVertical: 4,
  },
  modalOverlay: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  modalCard: {
    width: '100%',
    borderRadius: 28,
    borderWidth: 1,
    padding: 20,
    gap: 16,
  },
  modalHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  modalClose: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalBody: {
    backgroundColor: 'rgba(0,0,0,0.28)',
    borderRadius: 18,
    padding: 14,
    gap: 12,
  },
  modalLine: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  modalTotal: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.12)',
  },
});
