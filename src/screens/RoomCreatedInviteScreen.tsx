import React from 'react';
import { Pressable, ScrollView, Share, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { FadeSlideUp, PulseDot } from '../components/animated/MotionPrimitives';
import { ArrowRightIcon } from '../components/icons/Icons';
import { Avatar } from '../components/ui/Avatar';
import { Badge } from '../components/ui/Badge';
import { ClayCard } from '../components/ui/ClayCard';
import { QrCodeView } from '../components/ui/QrCodeView';
import { ScreenHeader } from '../components/ui/ScreenHeader';
import { TactileButton } from '../components/ui/TactileButton';
import { useApp } from '../state/AppContext';
import { useTheme } from '../theme/ThemeContext';
import { radius, spacing, typography } from '../theme/tokens';

export function RoomCreatedInviteScreen() {
  const { activeRoom, members, resetTo, navigate, showToast } = useApp();
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();

  const inviteUrl = `warikan.app/join/${activeRoom.code.toLowerCase().replace('-', '')}`;

  const handleShare = async (channel: string) => {
    try {
      await Share.share({
        message: `Join our WariKan nest "${activeRoom.name}"! Code: ${activeRoom.code} — https://${inviteUrl}`,
      });
    } catch {
      showToast(`Shared via ${channel}!`);
    }
  };

  return (
    <View style={[styles.screen, { backgroundColor: colors.canvas, paddingTop: Math.max(insets.top, 8) }]}>
      <ScreenHeader title="Room Created & Invite" showBack />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: spacing.margin,
          paddingBottom: Math.max(insets.bottom, 20) + 28,
          gap: 16,
        }}>
        <FadeSlideUp delay={0} style={{ alignItems: 'center', marginTop: 4 }}>
          <Badge label="🎉 NEST IS READY!" tone="lime" />
          <Text style={[typography.h1, styles.center, { color: colors.textPrimary, marginTop: 12 }]}>
            {activeRoom.name} is Live
          </Text>
          <Text style={[typography.body, styles.center, { color: colors.textSecondary, marginTop: 6, paddingHorizontal: 14 }]}>
            Invite your {Math.max(1, members.length - 1)} flatmates so everyone can track rent, groceries, and settle with zero friction.
          </Text>
        </FadeSlideUp>

        {/* Passcode + Animated QR */}
        <FadeSlideUp delay={100}>
          <ClayCard variant="hero" padding={20} borderRadius={radius.xxl}>
            <View style={styles.passRow}>
              <View>
                <Text style={[typography.labelSm, { color: colors.textOnHeroSecondary }]}>
                  ROOM PASSCODE
                </Text>
                <Text style={[typography.h2, { color: '#FFFFFF', letterSpacing: 3, marginTop: 2 }]}>
                  {activeRoom.code}
                </Text>
              </View>
              <Pressable
                onPress={() => showToast(`Copied ${activeRoom.code}!`)}
                style={[styles.copyBtn, { backgroundColor: colors.lime }]}>
                <Text style={[typography.labelMd, { color: colors.onLime }]}>Copy</Text>
              </Pressable>
            </View>

            <View style={{ marginVertical: 18 }}>
              <QrCodeView seed={activeRoom.code} size={196} showLaser />
            </View>

            <View style={styles.scanHint}>
              <PulseDot size={6} color={colors.lime} />
              <Text style={[typography.labelSm, { color: colors.textOnHeroSecondary }]}>
                Point camera to join immediately
              </Text>
            </View>

            <View
              style={[
                styles.urlBox,
                { backgroundColor: 'rgba(255,255,255,0.06)', borderColor: 'rgba(255,255,255,0.1)' },
              ]}>
              <Text numberOfLines={1} style={[typography.labelMd, { color: '#FFFFFF', flex: 1 }]}>
                🔗  {inviteUrl}
              </Text>
              <Pressable onPress={() => showToast('Invite link copied!')}>
                <Text style={[typography.labelSm, { color: colors.lime }]}>Copy URL</Text>
              </Pressable>
            </View>
          </ClayCard>
        </FadeSlideUp>

        {/* Fast Share row */}
        <FadeSlideUp delay={180}>
          <View style={styles.sectionHead}>
            <Text style={[typography.labelSm, { color: colors.textSecondary }]}>FAST SHARE LINK</Text>
            <Badge label="Direct App Launch" tone="mint" leftDot />
          </View>
          <View style={styles.shareGrid}>
            {[
              { label: 'WhatsApp', emoji: '💬', tint: '#10B981' },
              { label: 'Telegram', emoji: '✈️', tint: '#38BDF8' },
              { label: 'Messages', emoji: '💭', tint: '#BEF226' },
              { label: 'More...', emoji: '⋯', tint: '#9CB09B' },
            ].map(item => (
              <Pressable
                key={item.label}
                onPress={() => handleShare(item.label)}
                style={[
                  styles.shareTile,
                  { backgroundColor: colors.surfaceCard, borderColor: colors.border },
                ]}>
                <View style={[styles.shareOrb, { backgroundColor: item.tint + '22' }]}>
                  <Text style={{ fontSize: 18 }}>{item.emoji}</Text>
                </View>
                <Text style={[typography.labelSm, { color: colors.textPrimary }]}>{item.label}</Text>
              </Pressable>
            ))}
          </View>
        </FadeSlideUp>

        {/* Roommates join status */}
        <FadeSlideUp delay={260}>
          <ClayCard padding={16} borderRadius={radius.xxl}>
            <View style={styles.sectionHead}>
              <Text style={[typography.h3, { color: colors.textPrimary }]}>
                Roommates ({members.length} Members)
              </Text>
              <Badge
                label={`${members.filter(m => m.isCurrentUser).length} / ${members.length} Joined`}
                tone="neutral"
              />
            </View>

            <View style={{ gap: 10 }}>
              {members.map(m => (
                <View
                  key={m.id}
                  style={[
                    styles.memberRow,
                    { backgroundColor: colors.surfaceCardHigh, borderColor: colors.border },
                  ]}>
                  <Avatar initials={m.initials} color={m.color} size={38} ring={m.isCurrentUser} />
                  <View style={{ flex: 1 }}>
                    <View style={styles.memberHead}>
                      <Text numberOfLines={1} style={[typography.labelLg, { color: colors.textPrimary }]}>
                        {m.name}
                      </Text>
                      {m.isAdmin ? <Badge label="Admin" tone="lime" /> : null}
                    </View>
                    <Text numberOfLines={1} style={[typography.labelSm, { color: colors.textSecondary }]}>
                      {m.isCurrentUser ? `Created ${activeRoom.name}` : m.email}
                    </Text>
                  </View>
                  <Badge
                    label={m.isCurrentUser ? 'Joined' : 'Pending'}
                    tone={m.isCurrentUser ? 'mint' : 'neutral'}
                    leftDot={m.isCurrentUser}
                  />
                </View>
              ))}
            </View>

            <Pressable
              onPress={() => showToast('Resent invites to all pending flatmates!')}
              style={[styles.resendRow, { borderTopColor: colors.border }]}>
              <Text style={[typography.labelSm, { color: colors.textMuted }]}>Didn't get the invite?</Text>
              <Text style={[typography.labelMd, { color: colors.mode === 'dark' ? colors.lime : '#3F5500' }]}>
                Resend all {Math.max(0, members.length - 1)} invites
              </Text>
            </Pressable>
          </ClayCard>
        </FadeSlideUp>

        <FadeSlideUp delay={340} style={{ gap: 12 }}>
          <TactileButton
            label="Go to Home Dashboard"
            pulse
            rightIcon={<ArrowRightIcon size={18} color={colors.onLime} />}
            onPress={() => resetTo('HomeDashboard')}
          />
          <TactileButton
            label="Add First Expense Now"
            variant="ghost"
            onPress={() => {
              resetTo('HomeDashboard');
              navigate('AddExpense');
            }}
          />
        </FadeSlideUp>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  center: { textAlign: 'center' },
  passRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  copyBtn: { paddingHorizontal: 18, paddingVertical: 10, borderRadius: radius.full },
  scanHint: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 14,
  },
  urlBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 14,
    borderWidth: 1,
  },
  sectionHead: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  shareGrid: { flexDirection: 'row', gap: 10 },
  shareTile: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 18,
    borderWidth: 1,
    alignItems: 'center',
    gap: 6,
  },
  shareOrb: {
    width: 40,
    height: 40,
    borderRadius: 20,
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
  memberHead: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  resendRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 14,
    paddingTop: 12,
    borderTopWidth: 1,
  },
});
