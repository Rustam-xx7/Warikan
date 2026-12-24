import React, { useEffect, useRef, useState } from 'react';
import { Animated, Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { PulseDot } from '../components/animated/MotionPrimitives';
import { ArrowRightIcon, CloseIcon, ZapIcon } from '../components/icons/Icons';
import { Avatar } from '../components/ui/Avatar';
import { Badge } from '../components/ui/Badge';
import { ClayCard } from '../components/ui/ClayCard';
import { QrCodeView } from '../components/ui/QrCodeView';
import { TactileButton } from '../components/ui/TactileButton';
import { useApp } from '../state/AppContext';
import { useTheme } from '../theme/ThemeContext';
import { radius, spacing, typography } from '../theme/tokens';
import { formatCountdown, formatINR } from '../utils/format';

const UPI_APPS = ['GPay', 'PhonePe', 'Paytm', 'BHIM'];

export function PayViaUpiSheet() {
  const { paySheet, closePaySheet, markSettlementPaid, showToast } = useApp();
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const [selectedApp, setSelectedApp] = useState('GPay');
  const [secondsLeft, setSecondsLeft] = useState(896);
  const slideY = useRef(new Animated.Value(400)).current;

  useEffect(() => {
    if (!paySheet) return;
    setSecondsLeft(896);
    slideY.setValue(420);
    Animated.spring(slideY, {
      toValue: 0,
      speed: 20,
      bounciness: 5,
      useNativeDriver: true,
    }).start();

    const timer = setInterval(() => {
      setSecondsLeft(s => Math.max(0, s - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [paySheet, slideY]);

  if (!paySheet) return null;

  const handleConfirmPaid = () => {
    markSettlementPaid(paySheet.settlementId);
    closePaySheet();
  };

  return (
    <Modal visible transparent animationType="fade" onRequestClose={closePaySheet}>
      <View style={[styles.backdrop, { backgroundColor: colors.overlay }]}>
        <Pressable style={StyleSheet.absoluteFill} onPress={closePaySheet} />

        <Animated.View
          style={[
            styles.sheet,
            {
              backgroundColor: colors.surfaceHero,
              borderColor: colors.borderStrong,
              paddingBottom: Math.max(insets.bottom, 16) + 12,
              transform: [{ translateY: slideY }],
            },
          ]}>
          <View style={styles.handle} />

          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ gap: 14 }}>
            {/* Header */}
            <View style={styles.headerRow}>
              <View style={styles.headLeft}>
                <View style={[styles.zapOrb, { backgroundColor: colors.limeSoftBg }]}>
                  <ZapIcon size={16} color={colors.lime} />
                </View>
                <View>
                  <Text style={[typography.h3, { color: '#FFFFFF' }]}>Pay via UPI</Text>
                  <Text style={[typography.labelSm, { color: colors.textOnHeroSecondary }]}>
                    INSTANT PEER SETTLEMENT
                  </Text>
                </View>
              </View>
              <Pressable onPress={closePaySheet} style={styles.closeBtn}>
                <CloseIcon size={16} color="#FFFFFF" />
              </Pressable>
            </View>

            {/* Payee + Amount Card */}
            <ClayCard variant="hero" padding={16} borderRadius={radius.xl}>
              <View style={styles.payeeRow}>
                <Avatar initials={paySheet.payeeInitials} color={paySheet.payeeColor} size={42} ring />
                <View style={{ flex: 1 }}>
                  <Text style={[typography.labelSm, { color: colors.textOnHeroSecondary }]}>
                    Paying Flatmate
                  </Text>
                  <Text style={[typography.subtitle, { color: '#FFFFFF', fontWeight: '800' }]}>
                    {paySheet.payeeName}
                  </Text>
                </View>
                <Badge label="LIVE SPLIT" tone="lime" leftDot />
              </View>

              <Text style={[typography.labelSm, { color: colors.textOnHeroSecondary, marginTop: 14 }]}>
                SETTLEMENT BALANCE
              </Text>
              <Text style={[typography.currencyLg, { color: '#FFFFFF', marginTop: 2 }]}>
                <Text style={{ color: colors.lime }}>{formatINR(paySheet.amount)}</Text>
                <Text style={{ fontSize: 18, color: colors.textOnHeroSecondary }}>.00</Text>
              </Text>

              <View style={styles.reasonPill}>
                <Text numberOfLines={1} style={[typography.labelSm, { color: colors.textOnHeroSecondary }]}>
                  🏢  Sunnyvale Apt #402 • {paySheet.reason}
                </Text>
              </View>
            </ClayCard>

            {/* Dynamic QR Card */}
            <View style={styles.qrCard}>
              <Text style={[typography.labelSm, { color: colors.lime, marginBottom: 12 }]}>
                SCAN WITH ANY UPI APP
              </Text>
              <QrCodeView seed={paySheet.payeeUpi} size={184} showLaser />

              <View style={styles.timerRow}>
                <PulseDot size={6} color={colors.lime} />
                <Text style={[typography.labelSm, { color: colors.textOnHeroSecondary }]}>
                  DYNAMIC QR VALID FOR <Text style={{ color: '#FFFFFF' }}>{formatCountdown(secondsLeft)}</Text> MINS
                </Text>
              </View>

              <View style={styles.appsRow}>
                {UPI_APPS.map(app => {
                  const active = app === selectedApp;
                  return (
                    <Pressable
                      key={app}
                      onPress={() => {
                        setSelectedApp(app);
                        showToast(`Launching ${app} UPI intent...`);
                      }}
                      style={[
                        styles.appChip,
                        {
                          backgroundColor: active ? colors.limeSoftBg : 'rgba(255,255,255,0.06)',
                          borderColor: active ? colors.lime : 'rgba(255,255,255,0.12)',
                        },
                      ]}>
                      <Text style={[typography.labelSm, { color: active ? colors.lime : '#FFFFFF' }]}>
                        {app}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </View>

            {/* Copy VPA bar */}
            <View style={styles.vpaBar}>
              <View style={{ flex: 1 }}>
                <Text style={[typography.labelSm, { color: colors.textOnHeroSecondary }]}>
                  PAYEE UPI VPA
                </Text>
                <Text style={[typography.labelLg, { color: '#FFFFFF', marginTop: 2 }]}>
                  {paySheet.payeeUpi}
                </Text>
              </View>
              <Pressable
                onPress={() => showToast(`Copied ${paySheet.payeeUpi}`)}
                style={styles.copyVpaBtn}>
                <Text style={[typography.labelSm, { color: colors.lime }]}>Copy</Text>
              </Pressable>
            </View>

            <TactileButton
              label="I'VE PAID VIA UPI"
              pulse
              rightIcon={<ArrowRightIcon size={18} color={colors.onLime} />}
              onPress={handleConfirmPaid}
            />
            <Text style={[typography.labelSm, { color: colors.textOnHeroSecondary, textAlign: 'center' }]}>
              🔔  {paySheet.payeeName.split(' ')[0]} will receive an instant notification to confirm receipt.
            </Text>
          </ScrollView>
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  sheet: {
    maxHeight: '92%',
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    borderWidth: 1,
    borderBottomWidth: 0,
    paddingHorizontal: spacing.margin,
    paddingTop: 10,
  },
  handle: {
    width: 44,
    height: 5,
    borderRadius: 3,
    backgroundColor: 'rgba(255,255,255,0.22)',
    alignSelf: 'center',
    marginBottom: 14,
  },
  headerRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  headLeft: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  zapOrb: { width: 38, height: 38, borderRadius: 19, alignItems: 'center', justifyContent: 'center' },
  closeBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  payeeRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  reasonPill: {
    alignSelf: 'flex-start',
    marginTop: 10,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: radius.full,
    backgroundColor: 'rgba(255,255,255,0.06)',
  },
  qrCard: {
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    padding: 18,
    alignItems: 'center',
  },
  timerRow: { flexDirection: 'row', alignItems: 'center', gap: 7, marginTop: 14 },
  appsRow: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 8, marginTop: 14 },
  appChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: radius.full,
    borderWidth: 1,
  },
  vpaBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  copyVpaBtn: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: radius.full,
    backgroundColor: 'rgba(190,242,38,0.14)',
    borderWidth: 1,
    borderColor: 'rgba(190,242,38,0.35)',
  },
});
