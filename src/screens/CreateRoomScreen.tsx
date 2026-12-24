import React, { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { FadeSlideUp } from '../components/animated/MotionPrimitives';
import { ArrowRightIcon, CheckIcon, CloseIcon } from '../components/icons/Icons';
import { Avatar } from '../components/ui/Avatar';
import { Badge } from '../components/ui/Badge';
import { ClayCard } from '../components/ui/ClayCard';
import { ScreenHeader } from '../components/ui/ScreenHeader';
import { TactileButton } from '../components/ui/TactileButton';
import { useApp } from '../state/AppContext';
import { useTheme } from '../theme/ThemeContext';
import { radius, spacing, typography } from '../theme/tokens';
import { SplitMode } from '../types';

const VIBES = ['🏡', '🏢', '🛋', '🌴', '🌇'];
const CYCLES = ['1st of every month', '5th of every month', 'Last day of month'];

export function CreateRoomScreen() {
  const { members, addMember, removeMember, createRoom, navigate } = useApp();
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();

  const [roomName, setRoomName] = useState('Sunnyvale Apt #402');
  const [vibeIndex, setVibeIndex] = useState(0);
  const [cycleIdx, setCycleIdx] = useState(0);
  const [currency, setCurrency] = useState<'INR' | 'USD' | 'EUR'>('INR');
  const [inviteInput, setInviteInput] = useState('');
  const [splitMode, setSplitMode] = useState<SplitMode>('equal');

  const handleAdd = () => {
    if (!inviteInput.trim()) return;
    addMember(inviteInput);
    setInviteInput('');
  };

  const handleSubmit = () => {
    createRoom({
      name: roomName,
      vibeIndex,
      currency,
      cycleLabel: 'OCT CYCLE',
    });
    navigate('RoomCreatedInvite');
  };

  return (
    <View style={[styles.screen, { backgroundColor: colors.canvas, paddingTop: Math.max(insets.top, 8) }]}>
      <ScreenHeader title="Create Room" showBack />

      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{
          paddingHorizontal: spacing.margin,
          paddingBottom: Math.max(insets.bottom, 20) + 100,
          gap: 18,
        }}>
        {/* Step progress */}
        <FadeSlideUp delay={0}>
          <View style={styles.stepHead}>
            <Text style={[typography.labelSm, { color: colors.mode === 'dark' ? colors.lime : '#3F5500' }]}>
              STEP 1 OF 2
            </Text>
            <Text style={[typography.labelSm, { color: colors.textSecondary }]}>Apartment Details</Text>
          </View>
          <View style={[styles.progressTrack, { backgroundColor: colors.surfaceCardHighest }]}>
            <View style={[styles.progressFill, { backgroundColor: colors.lime }]} />
          </View>
        </FadeSlideUp>

        {/* Room name */}
        <FadeSlideUp delay={60}>
          <View style={styles.sectionHead}>
            <Text style={[typography.labelLg, { color: colors.textPrimary }]}>Apartment / Nest Name</Text>
            <Text style={[typography.labelSm, { color: colors.textMuted }]}>Visible to all flatmates</Text>
          </View>
          <ClayCard padding={12} borderRadius={radius.lg} active>
            <View style={styles.nameRow}>
              <Text style={{ fontSize: 18 }}>{VIBES[vibeIndex]}</Text>
              <TextInput
                value={roomName}
                onChangeText={setRoomName}
                placeholder="Sunnyvale Apt #402"
                placeholderTextColor={colors.textMuted}
                style={[styles.nameInput, { color: colors.textPrimary }]}
              />
              {roomName.length > 0 ? (
                <Pressable onPress={() => setRoomName('')} style={styles.clearBtn}>
                  <CloseIcon size={14} color={colors.textMuted} />
                </Pressable>
              ) : null}
            </View>
          </ClayCard>
        </FadeSlideUp>

        {/* Vibe picker */}
        <FadeSlideUp delay={120}>
          <Text style={[typography.labelLg, { color: colors.textPrimary, marginBottom: 10 }]}>
            Nest Icon & Vibe
          </Text>
          <View style={styles.vibeRow}>
            {VIBES.map((emoji, idx) => {
              const selected = idx === vibeIndex;
              return (
                <Pressable
                  key={emoji}
                  onPress={() => setVibeIndex(idx)}
                  style={[
                    styles.vibeTile,
                    {
                      backgroundColor: selected ? colors.lime : colors.surfaceCard,
                      borderColor: selected ? colors.lime : colors.border,
                    },
                  ]}>
                  <Text style={{ fontSize: 22 }}>{emoji}</Text>
                </Pressable>
              );
            })}
          </View>
        </FadeSlideUp>

        {/* Currency & cycle */}
        <FadeSlideUp delay={180} style={{ gap: 10 }}>
          <Text style={[typography.labelLg, { color: colors.textPrimary }]}>
            Currency & Household Cycle
          </Text>
          <Pressable
            onPress={() => setCurrency(c => (c === 'INR' ? 'USD' : c === 'USD' ? 'EUR' : 'INR'))}>
            <ClayCard padding={14} borderRadius={radius.lg}>
              <View style={styles.rowBetween}>
                <View style={styles.rowLeft}>
                  <View style={[styles.smOrb, { backgroundColor: colors.limeSoftBg }]}>
                    <Text style={{ color: colors.mode === 'dark' ? colors.lime : '#3F5500', fontWeight: '800' }}>
                      {currency === 'INR' ? '₹' : currency === 'USD' ? '$' : '€'}
                    </Text>
                  </View>
                  <View>
                    <Text style={[typography.labelLg, { color: colors.textPrimary }]}>
                      {currency} ({currency === 'INR' ? '₹' : currency === 'USD' ? '$' : '€'})
                    </Text>
                    <Text style={[typography.labelSm, { color: colors.textSecondary }]}>
                      {currency === 'INR' ? 'Indian Rupee' : currency === 'USD' ? 'US Dollar' : 'Euro'}
                    </Text>
                  </View>
                </View>
                <Badge label="Tap to switch" tone="lime" />
              </View>
            </ClayCard>
          </Pressable>

          <Pressable onPress={() => setCycleIdx(i => (i + 1) % CYCLES.length)}>
            <ClayCard padding={14} borderRadius={radius.lg}>
              <View style={styles.rowBetween}>
                <View style={styles.rowLeft}>
                  <View style={[styles.smOrb, { backgroundColor: colors.mintBg }]}>
                    <Text style={{ fontSize: 15 }}>📅</Text>
                  </View>
                  <View>
                    <Text style={[typography.labelLg, { color: colors.textPrimary }]}>Monthly Cycle</Text>
                    <Text style={[typography.labelSm, { color: colors.textSecondary }]}>
                      {CYCLES[cycleIdx]}
                    </Text>
                  </View>
                </View>
                <Badge label="Tap to switch" tone="mint" />
              </View>
            </ClayCard>
          </Pressable>
        </FadeSlideUp>

        {/* Flatmates */}
        <FadeSlideUp delay={240}>
          <View style={styles.sectionHead}>
            <View>
              <Text style={[typography.labelLg, { color: colors.textPrimary }]}>Who are your flatmates?</Text>
              <Text style={[typography.labelSm, { color: colors.textSecondary }]}>
                Split bills smoothly from day one
              </Text>
            </View>
            <Badge label={`${members.length} MEMBERS`} tone="lime" />
          </View>

          <ClayCard padding={12} borderRadius={radius.xl} style={{ gap: 10 }}>
            <View style={styles.addRow}>
              <TextInput
                value={inviteInput}
                onChangeText={setInviteInput}
                onSubmitEditing={handleAdd}
                placeholder="Flatmate's name or phone (+91...)"
                placeholderTextColor={colors.textMuted}
                style={[
                  styles.addInput,
                  {
                    backgroundColor: colors.surfaceInput,
                    borderColor: colors.borderStrong,
                    color: colors.textPrimary,
                  },
                ]}
              />
              <Pressable
                onPress={handleAdd}
                style={[styles.addBtn, { backgroundColor: colors.lime }]}>
                <Text style={[typography.labelLg, { color: colors.onLime }]}>+ Add</Text>
              </Pressable>
            </View>

            {members.map(m => (
              <View
                key={m.id}
                style={[
                  styles.memberRow,
                  { backgroundColor: colors.surfaceCardHigh, borderColor: colors.border },
                ]}>
                <Avatar initials={m.initials} color={m.color} size={38} />
                <View style={{ flex: 1 }}>
                  <View style={styles.memberTitleRow}>
                    <Text numberOfLines={1} style={[typography.labelLg, { color: colors.textPrimary }]}>
                      {m.name}
                    </Text>
                    {m.isCurrentUser ? <Badge label="YOU" tone="lime" /> : null}
                  </View>
                  <Text style={[typography.labelSm, { color: colors.textSecondary }]}>
                    {m.isCurrentUser ? 'Primary Organizer · Host' : m.phone}
                  </Text>
                </View>
                {m.isCurrentUser ? (
                  <View style={[styles.hostCheck, { backgroundColor: colors.limeSoftBg }]}>
                    <CheckIcon size={12} color={colors.lime} />
                  </View>
                ) : (
                  <Pressable onPress={() => removeMember(m.id)} style={styles.removeBtn}>
                    <CloseIcon size={14} color={colors.textMuted} />
                  </Pressable>
                )}
              </View>
            ))}
          </ClayCard>
        </FadeSlideUp>

        {/* Split Mode */}
        <FadeSlideUp delay={300}>
          <View style={styles.sectionHead}>
            <Text style={[typography.labelLg, { color: colors.textPrimary }]}>
              Default Expense Split Mode
            </Text>
            <Text style={[typography.labelSm, { color: colors.textMuted }]}>
              {splitMode === 'equal'
                ? `Equal ${Math.round(100 / Math.max(1, members.length))}% each`
                : splitMode === 'room_size'
                ? 'Weighted by room'
                : 'Custom ratios'}
            </Text>
          </View>

          <View style={styles.splitRow}>
            {[
              { id: 'equal' as const, label: 'Equal Split', icon: '⚖' },
              { id: 'room_size' as const, label: 'Room Size', icon: '📐' },
              { id: 'custom' as const, label: 'Custom %', icon: '◔' },
            ].map(opt => {
              const active = splitMode === opt.id;
              return (
                <Pressable
                  key={opt.id}
                  onPress={() => setSplitMode(opt.id)}
                  style={[
                    styles.splitTile,
                    {
                      backgroundColor: active ? colors.lime : colors.surfaceCard,
                      borderColor: active ? colors.lime : colors.border,
                    },
                  ]}>
                  <Text style={{ fontSize: 16, marginBottom: 4 }}>{opt.icon}</Text>
                  <Text
                    numberOfLines={1}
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
        </FadeSlideUp>

        <FadeSlideUp delay={340}>
          <ClayCard variant="high" padding={14} borderRadius={radius.xl}>
            <View style={styles.rowLeft}>
              <View style={[styles.smOrb, { backgroundColor: colors.limeSoftBg }]}>
                <Text style={{ fontSize: 16 }}>✨</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[typography.labelLg, { color: colors.textPrimary }]}>
                  Fair-Share Ledger Activated
                </Text>
                <Text style={[typography.labelSm, { color: colors.textSecondary, lineHeight: 16 }]}>
                  Invite links include single-tap UPI and WhatsApp verification for all invited flatmates.
                </Text>
              </View>
            </View>
          </ClayCard>
        </FadeSlideUp>
      </ScrollView>

      {/* Sticky Footer CTA */}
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
          label="Create Nest & Get Invite Code"
          pulse
          rightIcon={<ArrowRightIcon size={18} color={colors.onLime} />}
          onPress={handleSubmit}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  stepHead: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  progressTrack: { height: 6, borderRadius: 4, overflow: 'hidden' },
  progressFill: { width: '55%', height: '100%', borderRadius: 4 },
  sectionHead: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  nameInput: { flex: 1, fontSize: 16, fontWeight: '700', paddingVertical: 4 },
  clearBtn: { padding: 6 },
  vibeRow: { flexDirection: 'row', gap: 10 },
  vibeTile: {
    flex: 1,
    height: 54,
    borderRadius: 18,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  rowLeft: { flexDirection: 'row', alignItems: 'center', gap: 12, flex: 1 },
  smOrb: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addRow: { flexDirection: 'row', gap: 8 },
  addInput: {
    flex: 1,
    height: 44,
    borderRadius: 14,
    borderWidth: 1,
    paddingHorizontal: 12,
    fontSize: 13,
  },
  addBtn: {
    paddingHorizontal: 16,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  memberRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 10,
    borderRadius: 16,
    borderWidth: 1,
  },
  memberTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  hostCheck: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  removeBtn: { padding: 8 },
  splitRow: { flexDirection: 'row', gap: 10 },
  splitTile: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 18,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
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
